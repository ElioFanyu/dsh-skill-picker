/**
 * Skill picker — a composer control that lists every installed skill as a
 * clickable row with a Chinese display name and a one-line explanation.
 *
 * The catalog comes from the shipped `ctx.remote.skills` Remote (the same one
 * the `/` menu uses), so the picker never offers a skill the Host would refuse.
 * Picking a row types the matching `/name` command into the draft; the Host
 * still loads the skill from the sent text, so nothing here can bypass the
 * normal invocation path.
 */
window.__ModuleLoader__.load({
  id: '@local/dsh-skill-picker',
  factory(require) {
    const React = require('react')
    const ReactDOM = require('react-dom')
    const h = React.createElement
    const NS = 'skill-picker'

    /* ------------------------------------------------------------------ *
     * Display metadata. Keys are catalog ids: one entry per skill gives it a
     * Chinese label, a section and one Chinese line about what it is for.
     * A skill missing here still appears, labelled from the catalog and placed
     * by GROUP_RULES, so a new install is never hidden and rarely lands in 「其他」.
     * ------------------------------------------------------------------ */
    const SKILL_INFO = {
      'dev-expert': {
        zh: '编程专家',
        group: '开发编程',
        emoji: '👨‍💻',
        desc: '全栈编程助手：API 设计、Bug 诊断、代码生成与审查、重构、测试、性能与任务拆解。',
      },
      'dev-expert-pro': {
        zh: '编程专家 Pro',
        group: '开发编程',
        emoji: '🚀',
        desc: '在编程专家之上补充鸿蒙 ArkTS/ArkUI、微信小程序与小游戏资料，按专题读包内知识。',
      },
      'dev-god': {
        zh: '编程大神',
        group: '开发编程',
        emoji: '🧙',
        desc: '接手陌生代码库：拆需求、补实现、追根因、做重构、联调前后端，推进到能运行能验收。',
      },
      router: {
        zh: '游戏开发路由',
        group: '开发编程',
        emoji: '🧭',
        desc: '判断需求属于哪个引擎与哪类任务，再指向正确的技能；不确定用哪个技能时先问它。',
      },
      'code-drawn-world': {
        zh: '代码生成世界',
        group: '开发编程',
        emoji: '🧱',
        desc: '用代码而非模型生成整片可玩 3D 世界：函数式地形、无限草铺砖、程序化树石、可坍塌建筑。',
      },
      'game-design': {
        zh: '游戏概念与设计',
        group: '游戏设计',
        emoji: '📐',
        desc: '把小说或需求变成可玩的游戏概念，写世界规则、关卡与分支叙事、美术音频方向。',
      },
      'game-designer': {
        zh: '游戏系统设计师',
        group: '游戏设计',
        emoji: '🎮',
        desc: '设计玩法机制与核心循环、经济系统与通胀模型、数值配平，撰写 GDD 并规划试玩。',
      },
      'game-development-pro': {
        zh: '全引擎游戏开发',
        group: '游戏设计',
        emoji: '🕹️',
        desc: '覆盖设计到实现的游戏全流程：关卡、叙事、技术美术、音频，以及 Blender/Godot/Roblox/Unity/Unreal。',
      },
      'game-build': {
        zh: '游戏构建实现',
        group: '游戏设计',
        emoji: '🏗️',
        desc: '把已确认的设计做成能跑的灰盒再到成品，含规则回归、端到端验证命令与构建简报。',
      },
      'game-qa': {
        zh: '游戏盲玩验收',
        group: '游戏设计',
        emoji: '🔍',
        desc: '不读源码，以新玩家身份在目标环境从头盲玩，查上手引导、操作流与节奏，产出验收记录。',
      },
      'novel-to-game': {
        zh: '小说改编游戏',
        group: '游戏设计',
        emoji: '📖',
        desc: '端到端把小说改成可玩游戏：需求、改编分析、概念、世界与视觉设计、构建、盲玩验收。',
      },
      'novel-game-analyze': {
        zh: '小说拆解分析',
        group: '游戏设计',
        emoji: '🔬',
        desc: '拆小说为改编素材：主线弧光、冲突场景、人物动机、秘密与信息差、世界规则、改编边界。',
      },
      'level-design': {
        zh: '关卡设计',
        group: '游戏设计',
        emoji: '🗺️',
        desc: '与引擎无关的关卡设计：按真实控制器取玩家度量、钥匙与能力门禁与死锁检查、节奏铺陈。',
      },
      'card-game': {
        zh: '卡牌与构筑',
        group: '游戏类型',
        emoji: '🃏',
        desc: '设计卡牌与 deckbuilder：卡牌即数据加效果解释器、牌区、触发栈与可复现洗牌。',
      },
      'dialogue-systems': {
        zh: '分支对话系统',
        group: '游戏类型',
        emoji: '💬',
        desc: '用 Ink / Yarn Spinner / JSON 图做分支对话：台词、选项、条件、变量与本地化 ID。',
      },
      'fps-shooter': {
        zh: '第一人称射击',
        group: '游戏类型',
        emoji: '🔫',
        desc: '设计射击战斗：命中扫描与抛射物、击杀耗时、伤害衰减、后坐力、开镜灵敏度与延迟补偿。',
      },
      platformer: {
        zh: '平台跳跃',
        group: '游戏类型',
        emoji: '🎯',
        desc: '设计 2D 平台跳跃：土狼时间、跳跃缓冲、可变跳跃高度、下落重力、墙角修正、墙跳与检查点。',
      },
      puzzle: {
        zh: '解谜玩法',
        group: '游戏类型',
        emoji: '🧩',
        desc: '设计网格与逻辑解谜：三消连锁、推箱子、唯一解谜题、精确撤销与求解器验关。',
      },
      roguelike: {
        zh: 'Roguelike 循环',
        group: '游戏类型',
        emoji: '☠️',
        desc: '设计单局制 Roguelike：局内结构、永久死亡、局外成长、种子与每日挑战、回合顺序与视野。',
      },
      rpg: {
        zh: 'RPG 数值',
        group: '游戏类型',
        emoji: '⚔️',
        desc: '设计 RPG 进阶与战斗数值：带修正器栈的属性、经验曲线、伤害公式、装备词缀与任务。',
      },
      'survival-crafting': {
        zh: '生存与制作',
        group: '游戏类型',
        emoji: '🪓',
        desc: '设计生存制作循环：采集、配方与科技树、负重、腐坏、饥饿与温度、基地建造。',
      },
      'tower-defense': {
        zh: '塔防设计',
        group: '游戏类型',
        emoji: '🏰',
        desc: '设计塔防：路线与迷宫寻路、波次节奏、索敌优先级、护甲与飞行克星、金币经济。',
      },
      'visual-novel': {
        zh: '视觉小说',
        group: '游戏类型',
        emoji: '📺',
        desc: '用 Ren\'Py 或任意引擎做视觉小说：路线与结局、随时存档、回顾、仅跳过已读与打字机文本。',
      },
      'build-live-game': {
        zh: '联机运营游戏',
        group: '游戏类型',
        emoji: '🌐',
        desc: '用 Unity Services 做后端驱动玩法：通行证、成就、云存档、排行榜、匹配、虚拟经济与反作弊。',
      },
      'game-ai': {
        zh: '游戏 AI 设计',
        group: '玩法机制',
        emoji: '🤖',
        desc: '设计敌人与 NPC AI：选 FSM / 行为树 / 效用 / GOAP，并做感知、转向与 A* 寻路。',
      },
      'ai-behavior-trees-utility-ai': {
        zh: '行为树与效用 AI',
        group: '玩法机制',
        emoji: '🌳',
        desc: '与引擎无关的行为树与效用 AI 代码：黑板、响应式复合节点、装饰器与响应曲线打分。',
      },
      'input-systems': {
        zh: '输入系统',
        group: '玩法机制',
        emoji: '🎛️',
        desc: '设计输入架构：具名动作、摇杆死区、按键缓冲、带冲突检测的改键，含 Godot InputMap 代码。',
      },
      'save-systems': {
        zh: '存档系统',
        group: '玩法机制',
        emoji: '💾',
        desc: '与引擎无关的存档读档：序列化什么、槽位与自动存档、原子写入与版本迁移。',
      },
      'procedural-gen': {
        zh: '程序化生成',
        group: '玩法机制',
        emoji: '🌀',
        desc: '用 Python 做程序化生成：可复现随机、地牢布局、波函数坍缩、噪声地形与战利品表。',
      },
      'game-feel': {
        zh: '手感与打击感',
        group: '体验与表现',
        emoji: '💥',
        desc: '给可用机制加手感：基于创伤值的震屏、命中停顿、缓动补间、挤压拉伸与击退。',
      },
      'audio-design': {
        zh: '游戏音频设计',
        group: '体验与表现',
        emoji: '🎵',
        desc: '与引擎无关的音频技术：总线布局、分贝音量滑杆、响度、对白压音乐、自适应音乐与音效变化。',
      },
      'camera-systems': {
        zh: '摄像机系统',
        group: '体验与表现',
        emoji: '🎥',
        desc: '做游戏摄像机：2D 跟随死区与前瞻、第三人称环绕、第一人称视角与分屏。',
      },
      'performance-optimization': {
        zh: '性能优化',
        group: '体验与表现',
        emoji: '⚡',
        desc: '靠测量定位掉帧：CPU 还是 GPU 瓶颈，再取最大收益的修法（合批、对象池、GC 抖动）。',
      },
      'physics-tuning': {
        zh: '物理调校',
        group: '体验与表现',
        emoji: '🧲',
        desc: '与引擎无关的物理调校：固定步长与插值、穿模用 CCD、阻尼、求解迭代与碰撞层矩阵。',
      },
      'shader-programming': {
        zh: '着色器原理',
        group: '体验与表现',
        emoji: '✨',
        desc: '与引擎无关的着色器技术（GLSL，含 HLSL 对照）：消融、描边、菲涅尔边缘与后处理。',
      },
      'shader-graph-create-custom-node': {
        zh: 'ShaderGraph 自定义节点',
        group: '体验与表现',
        emoji: '🔧',
        desc: '用 HLSL 生成 Unity Shader Graph 的自定义节点，或把已有 HLSL 包成反射函数节点。',
      },
      'create-game-assets': {
        zh: '游戏美术筹划',
        group: '体验与表现',
        emoji: '🎨',
        desc: '规划、生成或选材并校验一致的游戏美术：风格指南、精灵、像素画、图集与授权记录。',
      },
      'true-pixel': {
        zh: '像素图原生重建',
        group: '体验与表现',
        emoji: '🧱',
        desc: '把生图产出的像素风图片还原成原生分辨率 PNG：识别像素网格、指定精灵尺寸、透明边缘与色板。',
      },
      'game-ui-ux': {
        zh: '游戏 UI 规则',
        group: '游戏 UI',
        emoji: '🖼️',
        desc: '与引擎无关的 HUD 与菜单规则：锚点与容器、缩放、安全区、手柄焦点、事件驱动 HUD 与无障碍。',
      },
      'game-ui-product-design': {
        zh: '游戏 UI 策划',
        group: '游戏 UI',
        emoji: '📋',
        desc: '出图前先做策划：写 GDD、PRD 与 UI 交互逻辑、交互流程与状态机。',
      },
      'game-ui-specification': {
        zh: '游戏 UI 规范',
        group: '游戏 UI',
        emoji: '📏',
        desc: '建立游戏 UI 规范与共享视觉契约：色彩、字体、布局、组件、交互态、适配与生图约束。',
      },
      'game-ui-extension': {
        zh: '游戏 UI 扩屏',
        group: '游戏 UI',
        emoji: '🧱',
        desc: '把已有游戏 UI 扩成完整屏幕体系：玩家旅程、功能流程、优先级清单、状态、边界与实现契约。',
      },
      'game-ui-page-generator': {
        zh: '游戏 UI 出图',
        group: '游戏 UI',
        emoji: '🖌️',
        desc: '按已确认风格与屏幕契约，一次生成一整张游戏 UI 页面，附页面简报与可复现提示词。',
      },
      'game-ui-component-breakdown': {
        zh: '游戏 UI 拆组件',
        group: '游戏 UI',
        emoji: '🧩',
        desc: '把已确认的 UI 页面拆成可单独生成的组件资产：命名、状态、尺寸、提示词与可追溯清单。',
      },
      'game-ui-sprite-sheet-splitter': {
        zh: 'UI 拼图拆分',
        group: '游戏 UI',
        emoji: '✂️',
        desc: '把整张 UI 拼图拆成独立透明 PNG，写出裁剪元数据、校验尺寸与 alpha、打包 ZIP。',
      },
      'game-ui-asset-pipeline': {
        zh: 'UI 图集交付',
        group: '游戏 UI',
        emoji: '📦',
        desc: '把语义化命名的透明 UI PNG 打成图集，保留状态与九宫格元数据，导出引擎交付清单。',
      },
      'game-ui-workflow': {
        zh: '游戏 UI 全流程',
        group: '游戏 UI',
        emoji: '🔗',
        desc: '串起端到端 UI 流水线：策划、规范、扩屏、出图、拆组件、拆分、打包、打图集、交付与校验。',
      },
      'godot-game-script-engineer': {
        zh: 'Godot 脚本工程',
        group: 'Godot',
        emoji: '🕹️',
        desc: 'Godot 4.x 玩法脚本专家：GDScript 2.0 类型安全、节点拆分、signal 解耦、Resource 建模与性能下沉。',
      },
      'godot-gdscript': {
        zh: 'GDScript 语言',
        group: 'Godot',
        emoji: '📜',
        desc: 'Godot 4.7 GDScript 2.0：静态类型、@export 与 @onready、await 协程，以及 3.x 代码迁移。',
      },
      'godot-2d-movement': {
        zh: 'Godot 2D 移动',
        group: 'Godot',
        emoji: '🏃',
        desc: 'Godot 4.7 CharacterBody2D 移动：平台跳跃、俯视八向、斜坡与单向平台，附无头落地测试。',
      },
      'godot-3d-essentials': {
        zh: 'Godot 3D 基础',
        group: 'Godot',
        emoji: '🧊',
        desc: 'Godot 4.7 3D 场景搭建：Camera3D、光照、WorldEnvironment、材质、GridMap 与坐标变换。',
      },
      'godot-animation': {
        zh: 'Godot 动画',
        group: 'Godot',
        emoji: '🎞️',
        desc: 'Godot 4.7 动画 API：AnimationPlayer、AnimationTree 状态机、AnimatedSprite2D 与 Tween。',
      },
      'godot-audio': {
        zh: 'Godot 音频',
        group: 'Godot',
        emoji: '🔊',
        desc: 'Godot 4.7 音频 API：AudioStreamPlayer 2D/3D、总线布局、音量静音、复音、循环与播放位置。',
      },
      'godot-csharp': {
        zh: 'Godot C#',
        group: 'Godot',
        emoji: '©️',
        desc: 'Godot 4.7 里的 C# 与 .NET：partial 节点类、PascalCase 生命周期、[Export] 与 [Signal] 及 csproj。',
      },
      'godot-gdscript-headless-testing': {
        zh: 'Godot 无头测试',
        group: 'Godot',
        emoji: '✅',
        desc: '用 godot --headless 跑 GDScript 测试与 SceneTree runner，失败返回非零，让 CI 卡住合并。',
      },
      'godot-multiplayer': {
        zh: 'Godot 联机',
        group: 'Godot',
        emoji: '🌐',
        desc: 'Godot 4.7 高层联机：ENet 建立加入、@rpc 与 rpc_id()、MultiplayerSpawner 与 Synchronizer。',
      },
      'godot-nodes-scenes': {
        zh: 'Godot 场景树',
        group: 'Godot',
        emoji: '🌲',
        desc: 'Godot 4.7 场景树结构：可复用 .tscn、instantiate()、autoload，以及断链 res:// 与 uid 检查。',
      },
      'godot-physics': {
        zh: 'Godot 物理',
        group: 'Godot',
        emoji: '⚙️',
        desc: 'Godot 4.7 物理 API：刚体与 Area、碰撞层与掩码、受击盒信号、RayCast 与空间查询、Jolt。',
      },
      'godot-resources': {
        zh: 'Godot 资源',
        group: 'Godot',
        emoji: '🗃️',
        desc: 'Godot 4.7 数据驱动：自定义 Resource、class_name 与 @export、.tres、共享引用与 duplicate_deep()。',
      },
      'godot-shaders': {
        zh: 'Godot 着色器',
        group: 'Godot',
        emoji: '💠',
        desc: 'Godot 4.7 着色语言：canvas_item、spatial 与粒子着色器、内置量、ShaderMaterial 接线与编译检查。',
      },
      'godot-signals-groups': {
        zh: 'Godot 信号分组',
        group: 'Godot',
        emoji: '📡',
        desc: 'Godot 4.7 信号与节点组：类型化信号、Callable 连接、一次性与延迟连接、事件总线与 call_group。',
      },
      'godot-tilemap': {
        zh: 'Godot 瓦片地图',
        group: 'Godot',
        emoji: '🧱',
        desc: 'Godot 4.7 TileMapLayer 与 TileSet：图集源、数据层、地形自动拼接与运行时 set_cell。',
      },
      'godot-ui-control': {
        zh: 'Godot UI 控件',
        group: 'Godot',
        emoji: '🪟',
        desc: 'Godot 4.7 Control 节点：锚点、容器、Theme 与 StyleBox、焦点邻居与拉伸，附无头布局检查。',
      },
      'unity-cli': {
        zh: 'Unity CLI 与编辑器',
        group: 'Unity',
        emoji: '⌨️',
        desc: '用命令行装编辑器、建项目、管模块与许可证，并向运行中的编辑器发指令改场景与跑 C#。',
      },
      'unity-workflow': {
        zh: 'Unity 工作流',
        group: 'Unity',
        emoji: '🎬',
        desc: '用 unity_* 工具驱动编辑器：建或开项目、连上运行中的编辑器、搭场景与物体、存盘。',
      },
      'new-unity-project': {
        zh: '新建 Unity 项目',
        group: 'Unity',
        emoji: '🆕',
        desc: '从零起一个 Unity 游戏：问清概念、目标平台与变现方式，边装编辑器边建项目、接版本控制与包。',
      },
      'unity-package-management': {
        zh: 'Unity 包管理',
        group: 'Unity',
        emoji: '📦',
        desc: '在编辑器外无头装 UPM 包：头less/CI 安装、校验包名版本、按品类平台变现挑包。',
      },
      'unity-asset-store': {
        zh: 'Unity 资源商店',
        group: 'Unity',
        emoji: '🛒',
        desc: '把你已购买的 Asset Store 资源搜索、下载并导入到 Unity 项目里。',
      },
      'initialize-ai-navigation': {
        zh: 'Unity 导航寻路',
        group: 'Unity',
        emoji: '🧭',
        desc: '配置 Unity AI Navigation：NavMesh 表面、代理、障碍、连线、区域与代价，含避障与巡逻。',
      },
      'physics-3d-collision': {
        zh: 'Unity 3D 碰撞',
        group: 'Unity',
        emoji: '💢',
        desc: '诊断 MonoBehaviour 的 3D PhysX 碰撞与触发：撞不到、穿模、射线漏检、刚体炸开、AddForce 失效。',
      },
      localization: {
        zh: 'Unity 本地化',
        group: 'Unity',
        emoji: '🌍',
        desc: '配置 Unity Localization：语言表、String/Asset Table、CJK 字体与 Addressables 工作流。',
      },
      'optimize-audio': {
        zh: 'Unity 音频优化',
        group: 'Unity',
        emoji: '🔉',
        desc: '优化 Unity 6 音频内存与 CPU：导入设置、Load Type、采样率编解码、3D 转单声道与 Mixer 开销。',
      },
      'optimize-text-mesh-pro': {
        zh: 'Unity 文字优化',
        group: 'Unity',
        emoji: '🔤',
        desc: 'TextMeshPro 字体栈：动态图集、padding、SDF16、AutoSize 纪律、世界与 UGUI 用法及内存分析。',
      },
      'optimize-web': {
        zh: 'Unity Web 优化',
        group: 'Unity',
        emoji: '🌐',
        desc: '优化 Unity 6 WebGL/WebGPU：减小体积、加快首屏、浏览器运行时性能与资源剥离、着色器变体削减。',
      },
      'urp-postprocessing': {
        zh: 'URP 后处理',
        group: 'Unity',
        emoji: '🌟',
        desc: '配置与排查 URP 后处理：Bloom、色调映射、色彩调整、景深、暗角、运动模糊等 Volume 覆盖。',
      },
      'validate-urp-render-graph-renderer-feature': {
        zh: 'URP RenderGraph 校验',
        group: 'Unity',
        emoji: '🧪',
        desc: '审阅 Unity 6+ 的 URP ScriptableRendererFeature：资源接线、材质绑定、执行结构、描述符与最佳实践。',
      },
      'setup-multiplayer-services': {
        zh: 'Unity 联机服务',
        group: 'Unity',
        emoji: '🔗',
        desc: '用 Unity Multiplayer Services 做在线对战：拓扑选型、玩家分组、托管、匹配、发现与会话房间。',
      },
      'setup-vivox-voice-chat': {
        zh: 'Unity 语音聊天',
        group: 'Unity',
        emoji: '🎤',
        desc: '用 Unity Vivox 加语音与文字聊天：麦克风权限、VAD 调参、音量静音、空间语音、队伍频道与私聊。',
      },
      'levelplay-unity-integration': {
        zh: 'Unity 广告变现',
        group: 'Unity',
        emoji: '📺',
        desc: '用 LevelPlay 聚合 SDK 在 Unity 里接广告：激励视频、插屏、横幅，配置网络与排查依赖问题。',
      },
      'implement-in-app-purchases': {
        zh: 'Unity 内购',
        group: 'Unity',
        emoji: '💳',
        desc: '实现与调试 Unity IAP：商品目录、消耗型/非消耗型/订阅、待确认流程、收据校验、恢复购买与多平台扩展。',
      },
      ui: {
        zh: 'Unity UI 总控',
        group: 'Unity UI',
        emoji: '🖥️',
        desc: 'Unity 界面的入口：判断该用 UI Toolkit、uGUI 还是 IMGUI，并分析现有界面结构与样式。',
      },
      'ui-ugui': {
        zh: 'uGUI 画布',
        group: 'Unity UI',
        emoji: '🪟',
        desc: '编辑与生成 uGUI：Canvas 层级、RectTransform、Layout Group 与预制体界面。',
      },
      'ui-uitk': {
        zh: 'UI Toolkit',
        group: 'Unity UI',
        emoji: '🧾',
        desc: '编辑与生成 UXML/USS：flex 布局、UIElements、运行时绑定、自定义控件与 PanelSettings。',
      },
      'ui-imgui': {
        zh: 'IMGUI 编辑器',
        group: 'Unity UI',
        emoji: '🛠️',
        desc: '维护旧式 IMGUI 编辑器代码：EditorWindow、自定义 Inspector、PropertyDrawer 与 OnGUI。',
      },
      'sprite-editor': {
        zh: 'Unity 精灵编辑',
        group: 'Unity UI',
        emoji: '🔲',
        desc: '用 C# 编辑器脚本改精灵属性：矩形、边框、轴心、轮廓与自动/网格/等距切割。',
      },
      'blender-director': {
        zh: 'Blender 任务总控',
        group: 'Blender 流程',
        emoji: '🎬',
        desc: '任何 Blender 资产任务的起点：规划生产线、协调多工种、对齐参考图与概念稿。',
      },
      'blender-modeling': {
        zh: 'Blender 建模交付',
        group: 'Blender 流程',
        emoji: '📘',
        desc: 'Blender 建模与交付教程：决策树选形、流水线（白模到精修）、参考图量测、装配验收与导出。',
      },
      'blender-modeler': {
        zh: 'Blender 核心建模',
        group: 'Blender 流程',
        emoji: '🧰',
        desc: 'Blender 核心建模：编辑模式、修改器、集合、精确建模与场景组织，适合白模与清理。',
      },
      'qa-review': {
        zh: 'Blender 质检放行',
        group: 'Blender 流程',
        emoji: '🔎',
        desc: 'Blender 资产的生产质检门：视口截图、校验清单、命名审计与放行/打回结论。',
      },
      'asset-optimization': {
        zh: 'Blender 资产优化',
        group: 'Blender 流程',
        emoji: '⚖️',
        desc: '按面数、拓扑、UV 效率、材质数与命名校验并优化 Blender 资产，导出前必过。',
      },
      'lod-pipeline': {
        zh: 'LOD 分级',
        group: 'Blender 流程',
        emoji: '📶',
        desc: '生成与校验 LOD：命名规则、屏幕尺寸目标与减面策略，用于游戏网格。',
      },
      retopology: {
        zh: '重拓扑',
        group: 'Blender 流程',
        emoji: '🔁',
        desc: '为动画ready 做生产级重拓扑：四边面为主、布线与面数效率。',
      },
      'uv-workflow': {
        zh: 'UV 展开',
        group: 'Blender 流程',
        emoji: '🗺️',
        desc: '生产级 UV：接缝布置、UV 打包、纹素密度、UDIM、光照贴图与模块化布局。',
      },
      'texture-workflow': {
        zh: '贴图流程',
        group: 'Blender 流程',
        emoji: '🖼️',
        desc: '生产贴图流程：图集、烘焙 AO/曲率/法线/粗糙度、贴花与贴图内存优化。',
      },
      materials: {
        zh: '材质制作',
        group: 'Blender 流程',
        emoji: '🎨',
        desc: 'Blender PBR 与风格化材质：金属、木、混凝土、织物、玻璃、污渍与程序化着色。',
      },
      lighting: {
        zh: '灯光',
        group: 'Blender 流程',
        emoji: '💡',
        desc: '电影与游戏灯光：三点布光、HDRI、恐怖光、体积光、轮廓光与情绪照明。',
      },
      lookdev: {
        zh: '外观开发',
        group: 'Blender 流程',
        emoji: '🔬',
        desc: '外观开发循环：材质+灯光+相机反复截图比对，直到着色读数正确。',
      },
      rendering: {
        zh: '渲染输出',
        group: 'Blender 流程',
        emoji: '🎞️',
        desc: 'Cycles 与 Eevee 渲染：采样、降噪、相机、渲染通道、色彩管理与渲染优化。',
      },
      compositing: {
        zh: '合成',
        group: 'Blender 流程',
        emoji: '🧪',
        desc: 'Blender 合成器：beauty 叠加、渲染通道、调色、辉光与交付输出。',
      },
      'camera-cinematography': {
        zh: '电影运镜',
        group: 'Blender 流程',
        emoji: '🎥',
        desc: '电影级镜头：构图、镜头焦段、景别与镜头语言，超出基础渲染设置。',
      },
      animation: {
        zh: '动画制作',
        group: 'Blender 流程',
        emoji: '🏃',
        desc: '游戏可用动画：走跑待机循环、战斗、机械动画、约束、曲线编辑器与 NLA 工作流。',
      },
      rigging: {
        zh: '骨骼绑定',
        group: 'Blender 流程',
        emoji: '🦴',
        desc: '生产级绑定：骨架、IK/FK、约束、权重绘制、机械绑定、面部绑定与驱动器。',
      },
      sculpting: {
        zh: '雕刻',
        group: 'Blender 流程',
        emoji: '🗿',
        desc: 'Blender 雕刻：Dyntopo、多分辨率、笔刷、alpha 流程、褶皱与破损细节。',
      },
      'cloth-sim': {
        zh: '布料模拟',
        group: 'Blender 流程',
        emoji: '👗',
        desc: '服装白模、布料模拟、固定组与烘焙到形态键或缓存，用于角色与道具。',
      },
      'hair-groom': {
        zh: '毛发梳理',
        group: 'Blender 流程',
        emoji: '💈',
        desc: '毛发梳理：曲线、粒子毛发、几何节点与游戏发片工作流。',
      },
      'geometry-nodes': {
        zh: '几何节点',
        group: 'Blender 流程',
        emoji: '🕸️',
        desc: '几何节点做程序化建模、散布、植被、建筑、管线与可复用节点组。',
      },
      'procedural-modeling': {
        zh: '程序化建模',
        group: 'Blender 流程',
        emoji: '⚙️',
        desc: '用几何节点与修改器生成石头、建筑、植被、道路、地形、管道与科幻面板。',
      },
      'physics-sim': {
        zh: '物理模拟',
        group: 'Blender 流程',
        emoji: '💣',
        desc: '刚体、软体与破坏模拟：约束、细胞破碎碎片与烘焙缓存。',
      },
      'vfx-fx': {
        zh: '特效',
        group: 'Blender 流程',
        emoji: '🔥',
        desc: '电影与游戏特效：烟、火、粒子、拖尾与几何节点 FX 搭建。',
      },
      'collision-proxy': {
        zh: '碰撞代理',
        group: 'Blender 流程',
        emoji: '🧱',
        desc: '制作碰撞代理：UCX/UHX 命名、凸包、胶囊体与简易碰撞网格。',
      },
      'export-pipeline': {
        zh: '导出流程',
        group: 'Blender 流程',
        emoji: '📤',
        desc: '从 Blender 导出到 FBX、GLTF、OBJ、USD、Alembic，校验缩放、轴心、朝向、法线与动画。',
      },
      'godot-export': {
        zh: 'Godot 模型导出',
        group: 'Blender 流程',
        emoji: '🎯',
        desc: '把网格与动画按 Godot 4.x 要求导出：优先 GLTF/GLB，修正缩放、材质、动画片段与碰撞。',
      },
      'unity-export': {
        zh: 'Unity 模型导出',
        group: 'Blender 流程',
        emoji: '🎯',
        desc: '把模型按 Unity 要求导出：缩放、朝向、材质、人形/通用骨骼、LOD 与碰撞导入。',
      },
      'unreal-export': {
        zh: 'Unreal 模型导出',
        group: 'Blender 流程',
        emoji: '🎯',
        desc: '把模型按 Unreal 要求导出：FBX 缩放、LOD、UCX 碰撞、插槽、材质与骨骼网格。',
      },
      'scene-assembly': {
        zh: '场景装配',
        group: 'Blender 流程',
        emoji: '🏗️',
        desc: '大场景布局：集合、链接、覆盖、面向流式的组织与成套装配。',
      },
      'set-dressing': {
        zh: '场景陈设',
        group: 'Blender 流程',
        emoji: '🪑',
        desc: '室内外陈设与环境叙事：道具密度、叙事簇与可读性规则。',
      },
      'visual-console-eras': {
        zh: '世代画风',
        group: 'Blender 流程',
        emoji: '📺',
        desc: '按世代做视觉方向：PS1–PS5 风格线索、街机、DOS、CRT、VHS 与胶片颗粒呈现。',
      },
      'character-artist': {
        zh: '角色美术',
        group: 'Blender 资产',
        emoji: '🧑',
        desc: 'AAA 角色建模：人体解剖、风格化、面部拓扑、服装、毛发与可直接绑定的网格。',
      },
      'creature-artist': {
        zh: '生物美术',
        group: 'Blender 资产',
        emoji: '🐉',
        desc: 'AAA 生物建模：奇幻、外星、怪物与有机设计，含解剖、肌肉流与骨结构。',
      },
      'environment-artist': {
        zh: '环境美术',
        group: 'Blender 资产',
        emoji: '🏞️',
        desc: 'AAA 环境美术：模块化套件、建筑、地形、植被与场景构图，兼顾游戏优化。',
      },
      'vegetation-artist': {
        zh: '植被美术',
        group: 'Blender 资产',
        emoji: '🌿',
        desc: '植被制作：树木、草片、树冠 LOD 与游戏友好叶片图集。',
      },
      'vehicle-artist': {
        zh: '载具美术',
        group: 'Blender 资产',
        emoji: '🚗',
        desc: '载具建模：汽车、卡车、飞机、船、机甲与轨道资产，含比例、板缝与 LOD 意识。',
      },
      'hard-surface': {
        zh: '硬表面',
        group: 'Blender 资产',
        emoji: '🔩',
        desc: 'AAA 硬表面：科幻、工业、军事、载具、武器与机械道具，含布尔倒角、面板线与细节件。',
      },
      'prop-artist': {
        zh: '道具美术',
        group: 'Blender 资产',
        emoji: '🪆',
        desc: '日常与关键道具建模：家具、工具、家居物件与 kitbash 部件。',
      },
      'character-archetypes': {
        zh: '角色原型',
        group: 'Blender 资产',
        emoji: '🎭',
        desc: '角色原型美术方向：奇幻种族、恐怖生物、职业（骑士/刺客/侦探）与体型（机甲/安卓/Q版）。',
      },
      'hd-2d-style': {
        zh: 'HD-2D 风格',
        group: 'Blender 资产',
        emoji: '🕹️',
        desc: 'HD-2D 美术方向：像素角色配 3D 环境，配合景深与舞台化打光。',
      },
      archviz: {
        zh: '建筑可视化',
        group: 'Blender 资产',
        emoji: '🏛️',
        desc: '建筑可视化：室内外按真实尺度、PBR 材质、相机构图，交付静帧或动画。',
      },
      'stylized-style': {
        zh: '风格化',
        group: '美术风格',
        emoji: '🎨',
        desc: '风格化美术方向：造型语言、夸张、色彩和谐、NPR 渲染与手绘资产流程。',
      },
      'realistic-style': {
        zh: '写实',
        group: '美术风格',
        emoji: '📷',
        desc: '写实 AAA 美术方向：摄影测量清理、真实尺度、CGI 级 PBR 精度与扫描优化。',
      },
      'lowpoly-style': {
        zh: '低多边形',
        group: '美术风格',
        emoji: '🔻',
        desc: '低多边形风格：PS1/PS2 与独立恐怖游戏的可读剪影、极简面数与强氛围。',
      },
      'pixel-art-style': {
        zh: '像素风',
        group: '美术风格',
        emoji: '🟦',
        desc: '像素与纹素受限的美术方向，用于像素渲染、低分辨率贴图与 HD-2D 相邻风格。',
      },
      'voxel-style': {
        zh: '体素风',
        group: '美术风格',
        emoji: '🧊',
        desc: '体素与 Minecraft 相邻风格：方块网格建模、受限色板与区块友好资产。',
      },
      'isometric-style': {
        zh: '等距视角',
        group: '美术风格',
        emoji: '🔷',
        desc: '等距与策略游戏美术：微缩景观取景、真等距相机、可读剪影与瓦片规则。',
      },
      'vector-style': {
        zh: '矢量风',
        group: '美术风格',
        emoji: '🔺',
        desc: '矢量干净风格：平涂填充、锐利剪影与界面级图形清晰度。',
      },
      'minimalist-style': {
        zh: '极简',
        group: '美术风格',
        emoji: '⬜',
        desc: '极简与抽象倾向：简化形、受限色板与留白。',
      },
      'painterly-style': {
        zh: '绘画风',
        group: '美术风格',
        emoji: '🖌️',
        desc: '绘画风：水彩与油画质感，柔边、颜料肌理与插画式打光。',
      },
      'hand-painted-style': {
        zh: '手绘贴图',
        group: '美术风格',
        emoji: '🖍️',
        desc: '手绘贴图方向：笔触固有色、柔和明度过渡与克制的风格化 PBR。',
      },
      'cartoon-style': {
        zh: '卡通',
        group: '美术风格',
        emoji: '🎈',
        desc: '卡通风格：挤压拉伸的可读造型、鲜明色彩与图形化剪影。',
      },
      'comic-book-style': {
        zh: '美漫风',
        group: '美术风格',
        emoji: '💥',
        desc: '漫画与图像小说风格：墨线强调、半调线索与高对比取景。',
      },
      'manga-style': {
        zh: '日漫风',
        group: '美术风格',
        emoji: '📖',
        desc: '日漫风格：黑白明度设计、速度线、网点质感与分镜式舞台。',
      },
      'anime-style': {
        zh: '动画风',
        group: '美术风格',
        emoji: '🌸',
        desc: '动画与赛璐璐渲染：硬色阶、卡通着色器、干净剪影与日式比例语言。',
      },
      'chibi-style': {
        zh: 'Q 版',
        group: '美术风格',
        emoji: '🐣',
        desc: 'Q 版与 SD 比例：大头身、简化解剖与可爱剪影规则。',
      },
      'stop-motion-craft-style': {
        zh: '定格手工',
        group: '美术风格',
        emoji: '🧵',
        desc: '定格动画与手工质感：黏土、纸艺与实物材料线索。',
      },
      'frutiger-aero-style': {
        zh: 'Frutiger Aero',
        group: '美术风格',
        emoji: '🫧',
        desc: 'Frutiger Aero：光泽拟物、水感界面、自然科技乐观与 2000 年代中期未来感。',
      },
      'neon-retrofuturism': {
        zh: '霓虹复古未来',
        group: '美术风格',
        emoji: '🌆',
        desc: '霓虹/蒸汽波/合成波与复古未来：网格地平线、铬材质与黄昏色板。',
      },
      'liminal-space-style': {
        zh: '阈限空间',
        group: '美术风格',
        emoji: '🚪',
        desc: '阈限空间与后室风格：空荡过渡建筑、错误熟悉感与无尽重复。',
      },
      'dream-weirdcore-style': {
        zh: '梦核怪核',
        group: '美术风格',
        emoji: '🌀',
        desc: '梦核、怪核与创伤核：怀旧错位、童年空间的超现实不安。',
      },
      'dream-surreal-mood': {
        zh: '梦境超现实',
        group: '美术风格',
        emoji: '☁️',
        desc: '梦境、超现实与神秘氛围方向，含希望与混沌两类情绪基调。',
      },
      'cozy-wholesome-mood': {
        zh: '温馨治愈',
        group: '美术风格',
        emoji: '🍵',
        desc: '温馨、可爱、治愈、放松与安宁的情绪方向。',
      },
      'dark-gritty-mood': {
        zh: '暗黑粗粝',
        group: '美术风格',
        emoji: '🌑',
        desc: '暗黑、粗粝、锈蚀、废弃、工业化、孤独与忧郁的情绪方向。',
      },
      'brutalist-mood': {
        zh: '粗野主义',
        group: '美术风格',
        emoji: '🏢',
        desc: '粗野主义与混凝土纪念碑氛围：裸露混凝土、纪念性尺度与冷峻构图。',
      },
      'noir-style': {
        zh: '黑色电影',
        group: '美术风格',
        emoji: '🌧️',
        desc: '黑色电影风格：高对比打光、湿街、剪影与单色或受限色彩调色。',
      },
      'horror-style': {
        zh: '心理恐怖',
        group: '美术风格',
        emoji: '😱',
        desc: '心理恐怖方向：稀疏工业空间、模拟媒介质感与张力驱动的打光。',
      },
      'indie-horror-aesthetics': {
        zh: '独立恐怖',
        group: '美术风格',
        emoji: '📼',
        desc: '独立恐怖美学合集：多款独立恐怖作品的视觉与氛围拆解。',
      },
      'analog-found-footage-horror': {
        zh: '模拟录像恐怖',
        group: '美术风格',
        emoji: '📹',
        desc: '模拟、VHS、CRT 与伪纪录片恐怖：相机瑕疵与纪录式取景。',
      },
      'psx-horror-style': {
        zh: 'PS1 恐怖',
        group: '美术风格',
        emoji: '🕹️',
        desc: 'PS1/PSX 时代恐怖：低多边形仿射贴图、低位深、雾与心理恐怖舞台。',
      },
      'body-horror-style': {
        zh: '身体恐怖',
        group: '美术风格',
        emoji: '🧬',
        desc: '身体恐怖方向：肉体错位、变异、融合与内脏质感的材料叙事。',
      },
      'cosmic-eldritch-horror': {
        zh: '宇宙恐怖',
        group: '美术风格',
        emoji: '🐙',
        desc: '宇宙与克苏鲁恐怖：非欧几里得线索、不可能的尺度与不可理解的形。',
      },
      'folk-horror-style': {
        zh: '民俗恐怖',
        group: '美术风格',
        emoji: '🌾',
        desc: '民俗恐怖：乡村仪式的不安、田园白昼的恐惧与群体错位叙事。',
      },
      'mascot-puppet-horror': {
        zh: '吉祥物恐怖',
        group: '美术风格',
        emoji: '🎪',
        desc: '吉祥物与玩偶恐怖：欢快品牌角色被做坏、毛毡泡沫质感与诡异表演。',
      },
      'retro-8bit-style': {
        zh: '8 位复古',
        group: '美术风格',
        emoji: '👾',
        desc: '8 位复古方向：NES 时代的像素与低分辨率美学。',
      },
      'retro-16bit-style': {
        zh: '16 位复古',
        group: '美术风格',
        emoji: '🎮',
        desc: '16 位复古方向：SNES/Genesis 时代的色彩厚度、抖动线索与精灵式清晰度。',
      },
      'fantasy-worlds': {
        zh: '奇幻世界',
        group: '世界题材',
        emoji: '🐲',
        desc: '奇幻世界建构：中世纪、高奇幻、黑暗奇幻与都市奇幻的资产语言。',
      },
      'sci-fi-punk-worlds': {
        zh: '科幻朋克',
        group: '世界题材',
        emoji: '🚀',
        desc: '科幻与朋克世界：硬科幻、太空、赛博、蒸汽、柴油、原子、太阳、生物与钟表朋克。',
      },
      'historical-worlds': {
        zh: '历史题材',
        group: '世界题材',
        emoji: '🏺',
        desc: '历史与年代世界：西部、海盗、武士忍者、维京、古埃及希腊罗马、维多利亚、现代与军事。',
      },
      'apocalypse-worlds': {
        zh: '末世题材',
        group: '世界题材',
        emoji: '☢️',
        desc: '末世与反乌托邦：后启示录、僵尸、外星入侵、后人类与乌托邦对照。',
      },
      'biome-worlds': {
        zh: '生物群系',
        group: '世界题材',
        emoji: '🌋',
        desc: '生物群系与环境方向：水下、沙漠、极地、丛林、地下与浮空岛。',
      },
      'genre-action-combat': {
        zh: '品类·动作格斗',
        group: '品类美术',
        emoji: '🥊',
        desc: '动作、砍杀、清板与格斗类游戏的可读战斗空间与道具语言。',
      },
      'genre-card-party-idle': {
        zh: '品类·卡牌休闲',
        group: '品类美术',
        emoji: '🎴',
        desc: '卡牌、构筑、派对、放置、教育与音游类的表现空间方向。',
      },
      'genre-metroidvania-roguelike': {
        zh: '品类·银河城',
        group: '品类美术',
        emoji: '🗝️',
        desc: '银河城与 Roguelike 类：生物群系门禁、房间模块与单局可读道具。',
      },
      'genre-narrative-vn': {
        zh: '品类·叙事',
        group: '品类美术',
        emoji: '📖',
        desc: '视觉小说、互动电影、步行模拟与剧情驱动表现的空间方向。',
      },
      'genre-open-world-sandbox': {
        zh: '品类·开放世界',
        group: '品类美术',
        emoji: '🌅',
        desc: '开放世界与沙盒：生物群系地标、可穿越尺度与探索道具。',
      },
      'genre-puzzle-platformer': {
        zh: '品类·解谜平台',
        group: '品类美术',
        emoji: '🧩',
        desc: '解谜与平台跳跃类：可读交互物、跳跃体量与清晰的危险语言。',
      },
      'genre-racing-sports': {
        zh: '品类·竞速体育',
        group: '品类美术',
        emoji: '🏁',
        desc: '竞速与体育类：赛道地标、体育场套件与高速可读性。',
      },
      'genre-rpg': {
        zh: '品类·RPG 世界',
        group: '品类美术',
        emoji: '🏰',
        desc: 'RPG/JRPG/CRPG/ARPG/MMO 世界：掉落稀有度读取与地区识别度。',
      },
      'genre-shooter': {
        zh: '品类·射击场景',
        group: '品类美术',
        emoji: '🎯',
        desc: 'FPS/TPS/大逃杀/撤离射击的关卡与道具：视线与掩体语言。',
      },
      'genre-soulslike': {
        zh: '品类·魂系',
        group: '品类美术',
        emoji: '⚰️',
        desc: '魂系游戏：纪念性忧郁空间、雾门、篝火地标与致命可读性。',
      },
      'genre-stealth': {
        zh: '品类·潜行',
        group: '品类美术',
        emoji: '🕵️',
        desc: '潜行类空间：阴影体积、便于巡逻的布局与隐蔽材质。',
      },
      'genre-strategy-sim': {
        zh: '品类·策略模拟',
        group: '品类美术',
        emoji: '♟️',
        desc: '策略、RTS、回合制、塔防、MOBA、城建、殖民模拟与模拟类方向。',
      },
      'genre-survival': {
        zh: '品类·生存',
        group: '品类美术',
        emoji: '🔥',
        desc: '生存与生存恐怖玩法空间：资源道具、制作可读性与张力动线。',
      },
      'dreamina-canvas-cli': {
        zh: '即梦画布创作',
        group: '多媒体创作',
        emoji: '🎨',
        desc: '通过即梦画布做图、视频与音频：文生图、图生图、文生视频、参考视频、首尾帧、配音与音乐。',
      },
      'jimeng-drama': {
        zh: '短剧漫剧创作',
        group: '多媒体创作',
        emoji: '🎬',
        desc: '竖屏多集短剧/漫剧全流程：设定、分集大纲、剧本、角色与场景图、分镜、片段视频与合成。',
      },
      'xyq-skill': {
        zh: '小云雀媒体创作',
        group: '多媒体创作',
        emoji: '🐦',
        desc: '用小云雀 CLI 上传素材或生图、生成视频、超分与擦字幕，并可操作画布、节点、3D 导演台。',
      },
      'xyq-short-drama-skill': {
        zh: '小云雀短剧',
        group: '多媒体创作',
        emoji: '🎭',
        desc: '调用小云雀短剧 Agent：原创或续写剧本、分集创作、角色场景图、故事版、片段视频与合成。',
      },
      'xyq-marketing-skill': {
        zh: '小云雀营销成片',
        group: '多媒体创作',
        emoji: '📣',
        desc: '用小云雀公开营销 API，按商品图文生成剧情广告、品牌大片或达人带货视频，并查询进度。',
      },
      'dsh-comfyui-workflows': {
        zh: 'ComfyUI 出图出片',
        group: '多媒体创作',
        emoji: '🖥️',
        desc: '用 ComfyUI 生成图片/视频/音频：先挑库里的工作流再运行，并管理画布与 API 工作流。',
      },
      patch: {
        zh: 'Patch 发布游戏',
        group: '多媒体创作',
        emoji: '🚀',
        desc: '用 Patch（patch.gg）制作、部署与发布浏览器游戏，也能在它的云端跑 Blender。',
      },
      'novel-writing': {
        zh: '中文小说创作',
        group: '内容创作',
        emoji: '✒️',
        desc: '中文小说全流程：立意卖点、世界观人物、卷章大纲、逐章成稿、三级修订与一致性审计。',
      },
      'zep-floorplan-walkthrough': {
        zh: '户型图三维漫游',
        group: '内容创作',
        emoji: '🏠',
        desc: '按住宅平面图生成可走动浏览的三维网页，支持滚动入室、四季切换、家装换版与离线交付。',
      },
      office: {
        zh: 'Office 文档套件',
        group: '内容创作',
        emoji: '📚',
        desc: '办公任务总入口；加载后才启用渲染、转换与重算工具，再转到 Word/Excel/PPT 分技能。',
      },
      'office-docx': {
        zh: 'Word 文档',
        group: '内容创作',
        emoji: '📄',
        desc: '创建、读取、编辑并校验 .docx 文档。',
      },
      'office-xlsx': {
        zh: 'Excel 表格',
        group: '内容创作',
        emoji: '📊',
        desc: '读取、创建、编辑并校验 .xlsx 工作簿、数据与公式。',
      },
      'office-pptx': {
        zh: 'PPT 演示文稿',
        group: '内容创作',
        emoji: '📽️',
        desc: '创建、读取、编辑并校验 .pptx 演示文稿。',
      },
      'multi-search-engine': {
        zh: '多引擎搜索',
        group: '搜索研究',
        emoji: '🔎',
        desc: '跨 16 个搜索引擎检索、去重并交叉验证，输出带来源链接与可信度标注的结构化结果。',
      },
      'dsh-doc': {
        zh: 'DSH 使用手册',
        group: '平台扩展',
        emoji: '📖',
        desc: '查 DSH 自身的功能、设置、插件、预设、工具与 Cordis API，也用于升级插件或 profile。',
      },
      'official-plugins': {
        zh: '官方插件速查',
        group: '平台扩展',
        emoji: '🧰',
        desc: '回答「这个功能有没有、能不能做到、去哪开」：查 DSH 可选插件覆盖的工具、输入、终端等能力。',
      },
      'personalized-pages': {
        zh: '自定义页面提案',
        group: '平台扩展',
        emoji: '📑',
        desc: '当你想在 DSH 里要一个页面、标签页、面板或小工具时，先按规范把方案提出来再实施。',
      },
      'skill-creator': {
        zh: '技能编写指南',
        group: '平台扩展',
        emoji: '✍️',
        desc: '教你写好一个技能：结构、触发描述、知识组织与可复用工作流。',
      },
      'self-improving-agent': {
        zh: '自我改进经验库',
        group: '平台扩展',
        emoji: '🔁',
        desc: '记录并维护踩过的坑、被纠正的假设与失效知识，下次先查再用，并定期复核有效性。',
      },
      'dsh-badge': {
        zh: 'DSH 署名徽章',
        group: '平台扩展',
        emoji: '🏷️',
        desc: '给文档、PR 或产出物加上「powered by dsh」徽章与可复用代码片段。',
      },
      'hindsight-coding-agent': {
        zh: 'Hindsight 记忆',
        group: '平台扩展',
        emoji: '🧠',
        desc: '读写跨会话的编码记忆，按仓库配置知识库，排查记忆相关问题。',
      },
      'openviking-memory': {
        zh: 'OpenViking 记忆',
        group: '平台扩展',
        emoji: '🗂️',
        desc: '用 OpenViking 持久上下文：提到「上次那件事」、要记住或遗忘、给文件链接仓库时用它。',
      },
      'openviking-skills': {
        zh: 'OpenViking 技能库',
        group: '平台扩展',
        emoji: '🧳',
        desc: '查找、使用、创建、安装、分享与迁移存在 OpenViking 里的技能。',
      },
      'openviking-rule-search': {
        zh: 'OpenViking 规则检索',
        group: '平台扩展',
        emoji: '📏',
        desc: '取回适用的 OpenViking 规则并检查是否符合，适合行动前确认约束。',
      },
      'ov-experience-memory': {
        zh: 'OpenViking 经验',
        group: '平台扩展',
        emoji: '📚',
        desc: '在可执行、多步或涉及工具的工作前取回经验记忆，提高可靠性。',
      },
      'ov-memory-doctor': {
        zh: 'OpenViking 体检',
        group: '平台扩展',
        emoji: '🩺',
        desc: '诊断修复 OpenViking 集成：插件启用、钩子、MCP、配置与服务器连通性。',
      },
      'taptap-maker': {
        zh: 'TapTap Maker',
        group: '平台扩展',
        emoji: '🛠️',
        desc: 'TapTap Maker 本地游戏开发：创建同步项目、开发 UrhoX 游戏、提交构建与查玩家反馈。',
      },
      'diagnose-windows-sandbox-acl': {
        zh: 'Windows 沙箱权限诊断',
        group: '系统环境',
        emoji: '🛡️',
        desc: '排查 Windows 上意外的沙箱拒绝访问，检查并修复相关目录 ACL。',
      },
    }

    const GROUPS = ['开发编程', '游戏设计', '游戏类型', '玩法机制', '体验与表现', '游戏 UI', 'Godot', 'Unity', 'Unity UI', 'Blender 流程', 'Blender 资产', '美术风格', '世界题材', '品类美术', '多媒体创作', '内容创作', '搜索研究', '平台扩展', '系统环境', '其他']

    const GROUP_EMOJI = {
      '开发编程': '🛠️',
      '游戏设计': '📐',
      '游戏类型': '🎲',
      '玩法机制': '⚙️',
      '体验与表现': '💥',
      '游戏 UI': '🖼️',
      'Godot': '🕹️',
      'Unity': '🎬',
      'Unity UI': '🖥️',
      'Blender 流程': '🧰',
      'Blender 资产': '🗿',
      '美术风格': '🎨',
      '世界题材': '🌍',
      '品类美术': '🎯',
      '多媒体创作': '🎬',
      '内容创作': '✒️',
      '搜索研究': '🔎',
      '平台扩展': '🧩',
      '系统环境': '🛡️',
      '其他': '📦',
    }

    /** Prefix rules that place a skill the table above does not list. */
    const GROUP_RULES = [
      ['blender-', 'Blender 流程'],
      ['godot-', 'Godot'],
      ['unity-', 'Unity'],
      ['unreal-', 'Blender 流程'],
      ['ui-ugui', 'Unity UI'],
      ['ui-uitk', 'Unity UI'],
      ['ui-imgui', 'Unity UI'],
      ['ui-', 'Unity UI'],
      ['ui', 'Unity UI'],
      ['genre-', '品类美术'],
      ['office-', '内容创作'],
      ['xyq-', '多媒体创作'],
      ['jimeng-', '多媒体创作'],
      ['dreamina-', '多媒体创作'],
      ['novel-', '内容创作'],
      ['dsh-', '平台扩展'],
      ['cordis-', '平台扩展'],
      ['openviking-', '平台扩展'],
      ['ov-', '平台扩展'],
      ['optimize-', 'Unity'],
      ['setup-', 'Unity'],
      ['urp-', 'Unity'],
      ['validate-urp-', 'Unity'],
      ['physics-3d-', 'Unity'],
      ['levelplay-', 'Unity'],
      ['sprite-', 'Unity UI'],
    ]

    const zh = {
      'button.label': '技能',
      'button.title': '浏览并选择技能',
      'panel.title': '选择技能',
      'panel.search': '搜索技能名称或用途',
      'panel.empty': '没有匹配的技能',
      'panel.emptyHint': '换个关键词，或清空搜索框查看全部技能。',
      'panel.loading': '正在读取技能列表…',
      'panel.error': '技能列表读取失败',
      'panel.retry': '重试',
      'panel.hint': '点击后会自动填入 /技能名，再补充具体需求即可发送。',
      'panel.count': '{0} 个技能',
      'panel.foldedCount': '已收起 {0} 组，共 {1} 个技能',
      'panel.noSession': '请先在会话中选择一个工作区，再挑选技能。',
      'panel.refresh': '刷新',
      'panel.refreshTitle': '重新读取技能目录（新装的技能会立刻出现）',
      'panel.unknown': '未收录',
      'panel.unknownTitle': '这个技能还没有中文名，先按目录原名显示；点选后会插入 /原名。',
      'panel.manualOnly': '仅手动调用',
      'panel.manualOnlyTitle': '该技能已关闭模型自动调用，只能从这里或 / 菜单主动选用。',
      'panel.englishDesc': '原文',
      'panel.englishDescTitle': '这个技能还没有中文简介，显示的是它自带说明的原文，未经翻译。',
      'panel.descMatch': '名称里没有匹配项，以下是用途里提到「{0}」的技能',
      'panel.descMatchShort': '按用途匹配',
      'panel.collapse': '收起这一组',
      'panel.expand': '展开这一组',
      'panel.collapseAll': '全部收起',
      'panel.expandAll': '全部展开',
    }
    const en = {
      'button.label': 'Skills',
      'button.title': 'Browse and pick a skill',
      'panel.title': 'Pick a skill',
      'panel.search': 'Search by name or purpose',
      'panel.empty': 'No matching skill',
      'panel.emptyHint': 'Try another keyword, or clear the search to see every skill.',
      'panel.loading': 'Loading skills…',
      'panel.error': 'Could not read the skill catalog',
      'panel.retry': 'Retry',
      'panel.hint': 'Picking a row fills /skill-name into the draft; add your request, then send.',
      'panel.count': '{0} skills',
      'panel.foldedCount': '{0} sections folded, {1} skills total',
      'panel.noSession': 'Open a session in a workspace first, then pick a skill.',
      'panel.refresh': 'Refresh',
      'panel.refreshTitle': 'Re-read the skill catalog (newly added skills appear immediately)',
      'panel.unknown': 'no title',
      'panel.unknownTitle': 'This skill has no display name yet, so it shows its catalog name; picking it inserts /name.',
      'panel.manualOnly': 'manual only',
      'panel.manualOnlyTitle': 'Model invocation is disabled for this skill; pick it here or from the / menu.',
      'panel.englishDesc': 'as written',
      'panel.englishDescTitle': 'No Chinese summary yet, so this shows the skill’s own wording untranslated.',
      'panel.descMatch': 'Nothing matched by name; these skills mention "{0}" in their purpose',
      'panel.descMatchShort': 'matched by purpose',
      'panel.collapse': 'Collapse this section',
      'panel.expand': 'Expand this section',
      'panel.collapseAll': 'Collapse all',
      'panel.expandAll': 'Expand all',
    }

    const CSS = `
.skp-root { display: inline-flex; align-items: center; }
.skp-button {
  display: inline-flex; align-items: center; gap: 6px;
  height: 28px; padding: 0 8px; border-radius: 8px;
  border: 1px solid transparent; background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit; font-size: 12.5px; cursor: pointer; white-space: nowrap;
}
.skp-button:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.skp-button[aria-expanded="true"] {
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}
.skp-button:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.skp-panel {
  position: fixed; z-index: 2400; box-sizing: border-box;
  display: flex; flex-direction: column; overflow: hidden;
  background: var(--dsw-alias-bg-overlay);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 14px;
  box-shadow: 0 18px 48px rgba(0, 0, 0, .22);
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
}
.skp-head { display: flex; flex-direction: column; gap: 8px; padding: 12px 12px 8px; border-bottom: 1px solid var(--dsw-alias-border-l1); }
.skp-head-row { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.skp-title { font-size: 13.5px; font-weight: 600; }
.skp-count { font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.skp-desc-match {
  padding: 1px 5px; border-radius: 5px; font-size: 10px; white-space: nowrap;
  color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-bg-layer-2);
}
.skp-search {
  width: 100%; box-sizing: border-box; height: 32px; padding: 0 10px;
  border-radius: 9px; border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 13px; outline: none;
}
.skp-search::placeholder { color: var(--dsw-alias-state-idle-primary); }
.skp-search:focus { border-color: var(--dsw-alias-brand-primary); }
.skp-body { overflow-y: auto; padding: 6px 6px 8px; overscroll-behavior: contain; }
.skp-group {
  display: flex; align-items: center; gap: 6px; width: 100%;
  padding: 6px 10px 4px; border: 0; background: transparent;
  font: inherit; font-size: 11.5px; font-weight: 600; letter-spacing: .02em;
  color: var(--dsw-alias-label-secondary); text-align: left; cursor: pointer;
  border-radius: 6px;
}
.skp-group:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.skp-group:focus-visible { outline: 2px solid var(--dsw-alias-border-l1); outline-offset: -2px; }
.skp-caret { flex: none; transition: transform .12s ease; }
.skp-group-name { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.skp-group-count {
  flex: none; padding: 0 5px; border-radius: 5px; font-size: 10px; font-weight: 500;
  color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-bg-layer-2);
}
.skp-section + .skp-section { margin-top: 1px; }
.skp-fold-all {
  padding: 2px 7px; border-radius: 6px; border: 1px solid var(--dsw-alias-border-l1);
  background: transparent; font: inherit; font-size: 10.5px; white-space: nowrap;
  color: var(--dsw-alias-label-secondary); cursor: pointer;
}
.skp-fold-all:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.skp-row {
  display: flex; gap: 10px; width: 100%; box-sizing: border-box; text-align: left;
  align-items: flex-start; padding: 8px 10px; border: 0; border-radius: 10px;
  background: transparent; color: inherit; font: inherit; cursor: pointer;
}
.skp-row:hover, .skp-row:focus-visible { background: var(--dsw-alias-bg-layer-2); outline: none; }
.skp-emoji {
  flex: none; width: 28px; height: 28px; border-radius: 9px;
  display: flex; align-items: center; justify-content: center;
  background: var(--dsw-alias-bg-layer-2); font-size: 15px; line-height: 1;
}
.skp-text { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.skp-name { font-size: 13px; font-weight: 600; line-height: 1.35; }
.skp-name small { margin-left: 6px; font-weight: 400; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.skp-badge-inline { margin-left: 0; margin-right: 6px; }
.skp-badge {
  margin-left: 6px; padding: 1px 5px; border-radius: 5px; font-size: 10px; font-weight: 500;
  color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-bg-layer-2);
  vertical-align: 1px;
}
.skp-head-side { display: inline-flex; align-items: center; gap: 6px; }
.skp-refresh {
  display: inline-flex; align-items: center; justify-content: center;
  width: 22px; height: 22px; padding: 0; border-radius: 6px; cursor: pointer;
  border: 1px solid transparent; background: transparent;
  color: var(--dsw-alias-label-secondary);
}
.skp-refresh:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}
.skp-refresh:disabled { opacity: .45; cursor: default; }
.skp-refresh:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.skp-desc {
  font-size: 12px; line-height: 1.45; color: var(--dsw-alias-label-secondary);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.skp-note { padding: 8px 12px; font-size: 11.5px; color: var(--dsw-alias-label-secondary); border-top: 1px solid var(--dsw-alias-border-l1); }
.skp-state { padding: 18px 14px; text-align: center; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 1.6; }
.skp-error { color: var(--dsw-alias-state-error-primary); }
.skp-retry {
  margin-top: 8px; height: 26px; padding: 0 10px; border-radius: 8px; cursor: pointer;
  border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px;
}
`

    /** Catalog-only fallback label for a skill the dictionary does not know. */
    function fallbackName(name) {
      return String(name || '')
        .split(/[-_]/)
        .filter(Boolean)
        .map((part) => (part.length > 1 ? part[0].toUpperCase() + part.slice(1) : part.toUpperCase()))
        .join(' ')
    }

    function nameOf(skill) {
      const known = SKILL_INFO[skill.name]
      return (known && known.zh) || fallbackName(skill.name)
    }

    /**
     * Section for a skill: an explicit table entry wins, otherwise the first
     * matching prefix rule, otherwise 「其他」. The rule fallback is what keeps a
     * newly installed engine or UI skill out of 「其他」 even before anyone
     * gives it a Chinese label.
     */
    function groupOf(skill) {
      const known = SKILL_INFO[skill.name]
      if (known && GROUPS.includes(known.group)) return known.group
      const id = String(skill.name || '').toLowerCase()
      for (const [prefix, group] of GROUP_RULES) {
        if (id.startsWith(prefix)) return group
      }
      return '其他'
    }

    function emojiOf(skill) {
      const known = SKILL_INFO[skill.name]
      return (known && known.emoji) || GROUP_EMOJI[groupOf(skill)] || '📦'
    }

    function descOf(skill) {
      const known = SKILL_INFO[skill.name]
      const text = (known && known.desc) || skill.description || skill.whenToUse || ''
      return String(text).replace(/\s+/g, ' ').trim()
    }

    /**
     * Collapsed sections are remembered per browser. Storage can be missing or
     * throw (private mode, quota, a host that blocks it), so every access is
     * guarded and a failure simply means "start expanded".
     */
    const COLLAPSE_KEY = 'dsh-skill-picker:collapsed'

    function readCollapsed() {
      try {
        const raw = window.localStorage && window.localStorage.getItem(COLLAPSE_KEY)
        if (!raw) return new Set()
        const parsed = JSON.parse(raw)
        return new Set(Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [])
      } catch (failure) {
        return new Set()
      }
    }

    function writeCollapsed(names) {
      try {
        if (window.localStorage) window.localStorage.setItem(COLLAPSE_KEY, JSON.stringify([...names]))
      } catch (failure) {
        /* a blocked or full store only costs the memory, not the toggle */
      }
    }

    function sortGroups(names) {
      return [...names].sort((a, b) => {
        const ai = GROUPS.indexOf(a)
        const bi = GROUPS.indexOf(b)
        return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi)
      })
    }

    /**
     * Skills flagged `disable-model-invocation` never reach the model's own
     * catalog; this picker and the `/` menu are their only entry points, so the
     * row says so. (`SkillEntry` carries no `source` field, so provenance is
     * not claimed here.)
     */
    function manualOnly(skill) {
      return skill.modelInvocable === false
    }

    /**
     * What a search term is matched against, strongest first. A skill's own
     * name and id say what it IS; its description mostly names other skills it
     * pairs with ("…not for Godot UI"), so treating description text as an equal
     * match made `godot` return unrelated rows that merely mention Godot.
     */
    function nameHaystack(skill) {
      return [nameOf(skill), skill.name, groupOf(skill)]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
    }

    function descHaystack(skill) {
      return [descOf(skill), skill.description, skill.whenToUse]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
    }

    /**
     * Every whitespace-separated term must be satisfied by the same field, so
     * "office xlsx" and "表格 公式" narrow instead of widening.
     *
     * Name/id/group hits are the primary set. Description hits are only
     * consulted when the query matches nothing by name, so a search for a name
     * never drags in rows that merely mention that word in prose.
     */
    function matchSkills(skills, terms) {
      if (terms.length === 0) return { rows: skills, byDescription: false }
      const byName = skills.filter((skill) => {
        if (!skill || !skill.name) return false
        const hay = nameHaystack(skill)
        return terms.every((term) => hay.includes(term))
      })
      if (byName.length > 0) return { rows: byName, byDescription: false }
      const byDesc = skills.filter((skill) => {
        if (!skill || !skill.name) return false
        const hay = descHaystack(skill)
        return terms.every((term) => hay.includes(term))
      })
      return { rows: byDesc, byDescription: byDesc.length > 0 }
    }

    /** Prefix hits on the id or the display name float to the top of their group. */
    function rankOf(skill, terms) {
      if (terms.length === 0) return 0
      const id = String(skill.name || '').toLowerCase()
      const display = nameOf(skill).toLowerCase()
      const first = terms[0]
      if (id.startsWith(first) || display.startsWith(first)) return 0
      if (id.includes(first) || display.includes(first)) return 1
      return 2
    }

    /** Fixed overlay geometry: above the control, clamped into the viewport. */
    function panelGeometry(anchor) {
      const rect = anchor.getBoundingClientRect()
      const width = Math.max(260, Math.min(400, window.innerWidth - 24))
      const left = Math.max(12, Math.min(rect.left, window.innerWidth - 12 - width))
      const bottom = Math.max(12, window.innerHeight - rect.top + 8)
      const maxHeight = Math.max(220, Math.min(460, rect.top - 16))
      return { left, bottom, width, maxHeight }
    }

    /** Whether the text ends with whitespace (a new token can follow directly). */
    function isSpaceTail(text) {
      if (text === '') return true
      const last = text.charCodeAt(text.length - 1)
      return last === 32 || last === 10 || last === 9 || last === 13 || last === 0x3000
    }

    /** Fallback translator for a window whose locale service is unavailable. */
    function localTranslator() {
      const isEn = typeof document !== 'undefined'
        && String(document.documentElement.lang || '').toLowerCase().startsWith('en')
      const dict = isEn ? en : zh
      return (key, params) => {
        const template = dict[key] || key
        if (!params) return template
        return template.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match))
      }
    }

    /** Locale-bound translator that re-renders on a language switch. */
    function useTranslator(localeService) {
      const usable = localeService
        && typeof localeService.bind === 'function'
        && typeof localeService.subscribe === 'function'
        && typeof localeService.getSnapshot === 'function'
      React.useSyncExternalStore(
        (listener) => (usable ? localeService.subscribe(listener) : () => {}),
        () => (usable ? localeService.getSnapshot() : null),
        () => (usable ? localeService.getSnapshot() : null),
      )
      return React.useMemo(
        () => (usable ? localeService.bind(NS) : localTranslator()),
        [usable, localeService],
      )
    }

    /** Stable selector: the plain draft text, or '' when the input is not bound. */
    function selectDraft(state) {
      return state && typeof state.draft === 'string' ? state.draft : ''
    }

    /** Fallback input hook for a slot without the standard `useInput` prop. */
    function useNoInput() {
      return ''
    }

    function SkillPicker(props) {
      const { sessionId, inputActions, useInput, getCatalog } = props
      const t = useTranslator(props.localeService)
      const inputHook = typeof useInput === 'function' ? useInput : useNoInput
      const draft = inputHook(selectDraft) || ''

      const [open, setOpen] = React.useState(false)
      const [query, setQuery] = React.useState('')
      const [status, setStatus] = React.useState('idle')
      const [skills, setSkills] = React.useState([])
      const [error, setError] = React.useState('')
      const [geo, setGeo] = React.useState(null)
      /**
       * Collapsed section names. Kept as a Set in state so a toggle re-renders.
       * Persisted per browser so a user who folds 美术风格 stays folded after
       * reopening the panel or reloading the page.
       */
      const [collapsed, setCollapsed] = React.useState(() => readCollapsed())
      const toggleGroup = React.useCallback((group) => {
        setCollapsed((prev) => {
          const next = new Set(prev)
          if (next.has(group)) next.delete(group)
          else next.add(group)
          writeCollapsed(next)
          return next
        })
      }, [])
      const anchorRef = React.useRef(null)
      const panelRef = React.useRef(null)
      const searchRef = React.useRef(null)
      const runRef = React.useRef(0)
      const loadRef = React.useRef(null)

      const load = React.useCallback(() => {
        const run = ++runRef.current
        const settle = (next) => {
          if (runRef.current === run) next()
        }
        setStatus('loading')
        setError('')
        let promise
        try {
          promise = getCatalog(sessionId)
        } catch (failure) {
          settle(() => {
            setStatus('error')
            setError(failure instanceof Error ? failure.message : String(failure))
          })
          return
        }
        Promise.resolve(promise).then(
          (list) => settle(() => {
            setSkills(Array.isArray(list) ? list : [])
            setStatus('ready')
          }),
          (failure) => settle(() => {
            setError(failure instanceof Error ? failure.message : String(failure))
            setStatus('error')
          }),
        )
      }, [getCatalog, sessionId])
      loadRef.current = load

      React.useEffect(() => {
        if (!open) return undefined
        load()
        const compute = () => {
          if (anchorRef.current) setGeo(panelGeometry(anchorRef.current))
        }
        compute()
        const onPointer = (event) => {
          const target = event.target
          if (!(target instanceof Node)) return
          if (panelRef.current && panelRef.current.contains(target)) return
          if (anchorRef.current && anchorRef.current.contains(target)) return
          setOpen(false)
        }
        const onKey = (event) => {
          if (event.key !== 'Escape') return
          event.preventDefault()
          event.stopPropagation()
          setOpen(false)
          const button = anchorRef.current && anchorRef.current.querySelector('button')
          if (button) button.focus()
        }
        window.addEventListener('resize', compute)
        window.addEventListener('scroll', compute, true)
        document.addEventListener('pointerdown', onPointer, true)
        document.addEventListener('keydown', onKey, true)
        return () => {
          runRef.current += 1
          window.removeEventListener('resize', compute)
          window.removeEventListener('scroll', compute, true)
          document.removeEventListener('pointerdown', onPointer, true)
          document.removeEventListener('keydown', onKey, true)
        }
      }, [open, load])

      React.useEffect(() => {
        if (!open) return undefined
        const timer = setTimeout(() => {
          if (searchRef.current) searchRef.current.focus()
        }, 0)
        return () => clearTimeout(timer)
      }, [open])

      /** Type the slash command for one skill at the current caret. */
      const pick = React.useCallback(
        (skill) => {
          setOpen(false)
          const token = '/' + skill.name + ' '
          try {
            const actions = inputActions
            const canInsert =
              actions &&
              typeof actions.captureInsertion === 'function' &&
              typeof actions.insertText === 'function'
            if (canInsert) {
              const span = actions.captureInsertion()
              const start = span && typeof span.start === 'number' ? span.start : 0
              const before = draft.slice(0, start)
              const lead = before === '' || isSpaceTail(before) ? '' : ' '
              if (actions.insertText(lead + token, span)) return
            }
            // The composer refused the edit (read-only phase): only replace an
            // empty draft, never throw away text the user already typed.
            if (draft.trim() === '' && actions && typeof actions.setDraft === 'function') {
              actions.setDraft(token)
            }
          } catch (failure) {
            console.error('[skill-picker] insert failed:', failure)
          }
        },
        [inputActions, draft],
      )

      const { groups, matchedByDescription } = React.useMemo(() => {
        const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
        const found = matchSkills(skills, terms)
        const buckets = new Map()
        for (const skill of found.rows) {
          const group = groupOf(skill)
          if (!buckets.has(group)) buckets.set(group, [])
          buckets.get(group).push(skill)
        }
        const built = sortGroups([...buckets.keys()]).map((group) => ({
          group,
          items: buckets.get(group).sort((a, b) => {
            const byRank = rankOf(a, terms) - rankOf(b, terms)
            if (byRank !== 0) return byRank
            return nameOf(a).localeCompare(nameOf(b), 'zh-Hans-CN')
          }),
        }))
        return { groups: built, matchedByDescription: found.byDescription }
      }, [skills, query])

      const visibleCount = React.useMemo(
        () => groups.reduce((total, bucket) => total + bucket.items.length, 0),
        [groups],
      )

      /** How many sections are folded, so the header can explain the shortened list. */
      const foldedGroups = React.useMemo(() => {
        if (query.trim() !== '') return 0
        return groups.reduce((total, bucket) => (collapsed.has(bucket.group) ? total + 1 : total), 0)
      }, [groups, collapsed, query])

      /**
       * True when every visible section is folded, so the button offers "expand
       * all". While searching, sections render expanded regardless of the stored
       * folds, so the control reports the search state instead.
       */
      const allCollapsed =
        query.trim() === '' && groups.length > 0 && groups.every((bucket) => collapsed.has(bucket.group))

      const toggleAllGroups = React.useCallback(
        (buckets) => {
          setCollapsed((prev) => {
            const everyFolded = buckets.every((bucket) => prev.has(bucket.group))
            const next = new Set(prev)
            for (const bucket of buckets) {
              if (everyFolded) next.delete(bucket.group)
              else next.add(bucket.group)
            }
            writeCollapsed(next)
            return next
          })
        },
        [],
      )

      const panel = open
        ? ReactDOM.createPortal(
            h(
              'div',
              {
                ref: panelRef,
                className: 'skp-panel',
                role: 'dialog',
                'aria-modal': 'false',
                'aria-label': t('panel.title'),
                style: geo
                  ? { left: `${geo.left}px`, bottom: `${geo.bottom}px`, width: `${geo.width}px`, maxHeight: `${geo.maxHeight}px` }
                  : { visibility: 'hidden', left: '12px', bottom: '12px', width: '340px', maxHeight: '360px' },
              },
              h(
                'div',
                { className: 'skp-head' },
                h(
                  'div',
                  { className: 'skp-head-row' },
                  h('span', { className: 'skp-title' }, t('panel.title')),
                  h(
                    'span',
                    { className: 'skp-head-side' },
                    h(
                      'span',
                      { className: 'skp-count' },
                      query.trim() === ''
                        ? foldedGroups > 0
                          ? t('panel.foldedCount', { 0: foldedGroups, 1: skills.length })
                          : t('panel.count', { 0: skills.length })
                        : t('panel.count', { 0: visibleCount }) + ' / ' + skills.length,
                    ),
                    matchedByDescription
                      ? h(
                          'span',
                          { className: 'skp-desc-match', title: t('panel.descMatch', { 0: query.trim() }) },
                          t('panel.descMatchShort'),
                        )
                      : null,
                    groups.length > 1
                      ? h(
                          'button',
                          {
                            type: 'button',
                            className: 'skp-fold-all',
                            title: allCollapsed ? t('panel.expandAll') : t('panel.collapseAll'),
                            'aria-label': allCollapsed ? t('panel.expandAll') : t('panel.collapseAll'),
                            onClick: () => toggleAllGroups(groups),
                          },
                          allCollapsed ? t('panel.expandAll') : t('panel.collapseAll'),
                        )
                      : null,
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'skp-refresh',
                        title: t('panel.refreshTitle'),
                        'aria-label': t('panel.refresh'),
                        disabled: status === 'loading',
                        onClick: () => loadRef.current && loadRef.current(),
                      },
                      h(
                        'svg',
                        { viewBox: '0 0 16 16', width: 13, height: 13, fill: 'none', 'aria-hidden': 'true' },
                        h('path', {
                          d: 'M13.5 8a5.5 5.5 0 1 1-1.7-3.97M13.5 2.5V5.5h-3',
                          stroke: 'currentColor',
                          strokeWidth: 1.5,
                          strokeLinecap: 'round',
                          strokeLinejoin: 'round',
                        }),
                      ),
                    ),
                  ),
                ),
                h('input', {
                  ref: searchRef,
                  className: 'skp-search',
                  type: 'text',
                  value: query,
                  autoComplete: 'off',
                  spellCheck: false,
                  placeholder: t('panel.search'),
                  'aria-label': t('panel.search'),
                  onChange: (event) => setQuery(event.currentTarget.value),
                }),
              ),
              h(
                'div',
                { className: 'skp-body' },
                status === 'loading' && skills.length === 0
                  ? h('div', { className: 'skp-state', role: 'status' }, t('panel.loading'))
                  : null,
                status === 'error'
                  ? h(
                      'div',
                      { className: 'skp-state skp-error', role: 'alert' },
                      h('div', null, t('panel.error')),
                      h('div', null, String(error || '')),
                      h(
                        'button',
                        { type: 'button', className: 'skp-retry', onClick: () => loadRef.current && loadRef.current() },
                        t('panel.retry'),
                      ),
                    )
                  : null,
                status !== 'error' && status !== 'loading' && groups.length === 0
                  ? h(
                      'div',
                      { className: 'skp-state' },
                      h('div', null, t('panel.empty')),
                      h('div', null, t('panel.emptyHint')),
                    )
                  : null,
                groups.map((bucket) => {
                  // While searching, a stored fold must not hide a match the user
                  // is actively looking for: the query wins over the saved state.
                  const isCollapsed = query.trim() === '' && collapsed.has(bucket.group)
                  return h(
                    'div',
                    { key: bucket.group, className: 'skp-section' },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'skp-group',
                        'aria-expanded': !isCollapsed,
                        title: isCollapsed ? t('panel.expand') : t('panel.collapse'),
                        onClick: () => toggleGroup(bucket.group),
                      },
                      h(
                        'svg',
                        {
                          className: 'skp-caret',
                          viewBox: '0 0 12 12',
                          width: 10,
                          height: 10,
                          'aria-hidden': 'true',
                          style: { transform: isCollapsed ? 'rotate(-90deg)' : 'none' },
                        },
                        h('path', { d: 'M2 4l4 4 4-4', fill: 'none', stroke: 'currentColor', strokeWidth: '1.6', strokeLinecap: 'round', strokeLinejoin: 'round' }),
                      ),
                      h('span', { className: 'skp-group-name' }, bucket.group),
                      h('span', { className: 'skp-group-count' }, String(bucket.items.length)),
                    ),
                    isCollapsed
                      ? null
                      : bucket.items.map((skill) =>
                          h(
                        'button',
                        { key: skill.name, type: 'button', className: 'skp-row', onClick: () => pick(skill) },
                        h('span', { className: 'skp-emoji', 'aria-hidden': 'true' }, emojiOf(skill)),
                        h(
                          'span',
                          { className: 'skp-text' },
                          h(
                            'span',
                            { className: 'skp-name' },
                            nameOf(skill),
                            h('small', null, '/' + skill.name),
                            SKILL_INFO[skill.name]
                              ? null
                              : h(
                                  'span',
                                  { className: 'skp-badge', title: t('panel.unknownTitle') },
                                  t('panel.unknown'),
                                ),
                          ),
                          h(
                            'span',
                            { className: 'skp-desc' },
                            manualOnly(skill)
                              ? h('span', { className: 'skp-badge skp-badge-inline' }, t('panel.manualOnly'))
                              : null,
                            SKILL_INFO[skill.name]
                              ? null
                              : h(
                                  'span',
                                  { className: 'skp-badge skp-badge-inline', title: t('panel.englishDescTitle') },
                                  t('panel.englishDesc'),
                                ),
                            descOf(skill),
                          ),
                        ),
                      ),
                    )
                  )
                },
                ),
              ),
              h('div', { className: 'skp-note' }, t('panel.hint')),
            ),
            document.body,
          )
        : null

      return h(
        'div',
        { className: 'skp-root', ref: anchorRef },
        h(
          'button',
          {
            type: 'button',
            className: 'skp-button',
            title: t('button.title'),
            'aria-label': t('button.title'),
            'aria-haspopup': 'dialog',
            'aria-expanded': open,
            onClick: () => setOpen((value) => !value),
          },
          h(
            'svg',
            { viewBox: '0 0 16 16', width: 14, height: 14, fill: 'none', 'aria-hidden': 'true' },
            h('path', {
              d: 'M3 4.5h10M3 8h6M3 11.5h4',
              stroke: 'currentColor',
              strokeWidth: 1.6,
              strokeLinecap: 'round',
            }),
          ),
          h('span', null, t('button.label')),
        ),
        panel,
      )
    }

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'skill-picker: dictionaries')
      ctx.effect(() => {
        const style = document.createElement('style')
        style.dataset.plugin = 'skill-picker'
        style.textContent = CSS
        document.head.appendChild(style)
        return () => style.remove()
      }, 'skill-picker: styles')

      const localeService = ctx.get('locale')

      /** Optional service lookup: an absent service answers undefined, never throws. */
      const lookup = (name) => {
        try {
          const found = ctx.get(name, false)
          if (found !== undefined && found !== null) return found
        } catch (_error) {
          /* fall through to the strict form */
        }
        try {
          return ctx.get(name)
        } catch (_error) {
          return undefined
        }
      }

      /** Read the same catalog the '/' menu uses, for one Session. */
      const getCatalog = async (sessionId) => {
        // DSH 0.4: associated service keys use ':' instead of '.' (the old
        // dotted key still resolves through a silent compatibility shim that
        // will be removed). Property access `ctx.remote.skills` is unchanged.
        const skills = lookup('remote:skills')
        const sessions = lookup('sessions')
        if (!skills) throw new Error('Skill catalog is unavailable in this window.')
        if (!sessions) throw new Error('Session service is unavailable in this window.')
        if (!sessionId) throw new Error('No Session is selected.')
        return sessions.using(sessionId, { source: 'controllerOperation' }, async (reference) => {
          const snapshot = reference && reference.binding && reference.binding.session
            ? reference.binding.session.getSnapshot()
            : undefined
          if (snapshot && snapshot.openState !== 'open') {
            throw new Error(snapshot.openError ? String(snapshot.openError) : 'The Session is not open yet.')
          }
          const result = await skills.list({ sessionId })
          if (!result || result.ok !== true) {
            const detail = result && result.error ? result.error.message || result.error.code : 'skills/list failed'
            throw new Error(String(detail))
          }
          const value = result.value && result.value.skills
          return Array.isArray(value) ? value : []
        })
      }

      ctx.slots.inject('conversation.input.left', () =>
        ctx.slots.register(
          { name: 'conversation.input.left', id: 'skill-picker', order: 5, locale: NS },
          (props) => h(SkillPicker, { ...props, localeService, getCatalog }),
        ),
      )
    }

    return {
      inject: ['slots', 'locale'],
      apply,
    }
  },
})
