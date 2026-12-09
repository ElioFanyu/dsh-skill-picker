# Unity（17 个技能）

> 这组解决：Unity 编辑器、包、优化、变现、联机

[← 返回总览](../README.md)

---

## 怎么跟这组技能说话

说明 Unity 版本与是否在编辑器里运行。很多 Unity 技能能直接操作正在运行的编辑器。

**通用模板**

```
用 /技能名 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

**实际例子**

```
用 /physics-3d-collision 帮我：
版本：Unity 6
目标：玩家走进触发区域要弹提示
现状：OnTriggerEnter 完全不触发
场景：Assets/Scenes/Level1.unity
要求：帮我定位是 Collider 还是 Rigidbody 的问题
```

---

## 技能清单

### ⌨️ Unity CLI 与编辑器

`/unity-cli`

用命令行装编辑器、建项目、管模块与许可证，并向运行中的编辑器发指令改场景与跑 C#。

**怎么用**

```
用 /unity-cli 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

---

### 🎬 Unity 工作流

`/unity-workflow`

用 unity_* 工具驱动编辑器：建或开项目、连上运行中的编辑器、搭场景与物体、存盘。

**怎么用**

```
用 /unity-workflow 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

> 这个技能由运行时注册，本机没有独立文件；触发方式与其他技能相同。

---

### 🆕 新建 Unity 项目

`/new-unity-project`

从零起一个 Unity 游戏：问清概念、目标平台与变现方式，边装编辑器边建项目、接版本控制与包。

**怎么用**

```
用 /new-unity-project 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

---

### 📦 Unity 包管理

`/unity-package-management`

在编辑器外无头装 UPM 包：头less/CI 安装、校验包名版本、按品类平台变现挑包。

**适用场景**（来自技能自身说明）

- Add / remove / upgrade one or more packages in an existing or freshly-created project.
- Set up a project's packages non-interactively in CI.
- Verify a package id exists, or find its available versions, before depending on it.
- Decide which packages a game actually needs — see

**怎么用**

```
用 /unity-package-management 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

---

### 🛒 Unity 资源商店

`/unity-asset-store`

把你已购买的 Asset Store 资源搜索、下载并导入到 Unity 项目里。

**怎么用**

```
用 /unity-asset-store 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

> 这个技能由运行时注册，本机没有独立文件；触发方式与其他技能相同。

---

### 🧭 Unity 导航寻路

`/initialize-ai-navigation`

配置 Unity AI Navigation：NavMesh 表面、代理、障碍、连线、区域与代价，含避障与巡逻。

**怎么用**

```
用 /initialize-ai-navigation 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

---

### 💢 Unity 3D 碰撞

`/physics-3d-collision`

诊断 MonoBehaviour 的 3D PhysX 碰撞与触发：撞不到、穿模、射线漏检、刚体炸开、AddForce 失效。

**怎么用**

```
用 /physics-3d-collision 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

---

### 🌍 Unity 本地化

`/localization`

配置 Unity Localization：语言表、String/Asset Table、CJK 字体与 Addressables 工作流。

**怎么用**

```
用 /localization 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

---

### 🔉 Unity 音频优化

`/optimize-audio`

优化 Unity 6 音频内存与 CPU：导入设置、Load Type、采样率编解码、3D 转单声道与 Mixer 开销。

**怎么用**

```
用 /optimize-audio 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

---

### 🔤 Unity 文字优化

`/optimize-text-mesh-pro`

TextMeshPro 字体栈：动态图集、padding、SDF16、AutoSize 纪律、世界与 UGUI 用法及内存分析。

**怎么用**

```
用 /optimize-text-mesh-pro 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

---

### 🌐 Unity Web 优化

`/optimize-web`

优化 Unity 6 WebGL/WebGPU：减小体积、加快首屏、浏览器运行时性能与资源剥离、着色器变体削减。

**怎么用**

```
用 /optimize-web 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

---

### 🌟 URP 后处理

`/urp-postprocessing`

配置与排查 URP 后处理：Bloom、色调映射、色彩调整、景深、暗角、运动模糊等 Volume 覆盖。

**怎么用**

```
用 /urp-postprocessing 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

---

### 🧪 URP RenderGraph 校验

`/validate-urp-render-graph-renderer-feature`

审阅 Unity 6+ 的 URP ScriptableRendererFeature：资源接线、材质绑定、执行结构、描述符与最佳实践。

**适用场景**（来自技能自身说明）

- reviewing AI-generated Unity URP Render Graph renderer feature code
- validating a custom `ScriptableRendererFeature` before integrating it
- checking for common Render Graph resource wiring and pass setup mistakes
- diagnosing suspicious but plausible Render Graph pass implementations

**怎么用**

```
用 /validate-urp-render-graph-renderer-feature 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

---

### 🔗 Unity 联机服务

`/setup-multiplayer-services`

用 Unity Multiplayer Services 做在线对战：拓扑选型、玩家分组、托管、匹配、发现与会话房间。

**怎么用**

```
用 /setup-multiplayer-services 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

---

### 🎤 Unity 语音聊天

`/setup-vivox-voice-chat`

用 Unity Vivox 加语音与文字聊天：麦克风权限、VAD 调参、音量静音、空间语音、队伍频道与私聊。

**怎么用**

```
用 /setup-vivox-voice-chat 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

---

### 📺 Unity 广告变现

`/levelplay-unity-integration`

用 LevelPlay 聚合 SDK 在 Unity 里接广告：激励视频、插屏、横幅，配置网络与排查依赖问题。

**怎么用**

```
用 /levelplay-unity-integration 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

---

### 💳 Unity 内购

`/implement-in-app-purchases`

实现与调试 Unity IAP：商品目录、消耗型/非消耗型/订阅、待确认流程、收据校验、恢复购买与多平台扩展。

**怎么用**

```
用 /implement-in-app-purchases 帮我：

【版本】Unity 6 / 2022 LTS
【目标】实现/修复 XX
【现状】<贴报错或描述现象>
【场景/预制体】Assets/Scenes/Main.unity
【要求】不要手动改 .unity 文件，走编辑器
```

---

[← 返回总览](../README.md)
