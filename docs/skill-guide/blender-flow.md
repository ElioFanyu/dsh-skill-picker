# Blender 流程（32 个技能）

> 这组解决：怎么把活干完：建模、UV、绑定、动画、导出

[← 返回总览](../README.md)

---

## 怎么跟这组技能说话

Blender 系列分「流程」和「资产」：流程管怎么把活干完，资产管做成什么样。说清交付给哪个引擎。

**通用模板**

```
用 /技能名 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

**实际例子**

```
用 /blender-modeling 做：
对象：一台复古收音机
参考：<附图>
目标引擎：Godot
面数预算：低模 3000 面以内
交付：GLB + 源文件
```

---

## 技能清单

### 🎬 Blender 任务总控

`/blender-director`

任何 Blender 资产任务的起点：规划生产线、协调多工种、对齐参考图与概念稿。

**适用场景**（来自技能自身说明）

- Any new Blender asset request (props, environments, characters, creatures)
- Multi-discipline tasks spanning modeling, UVs, materials, rigging, export
- Ambiguous requests needing workflow analysis
- Production planning, polycount targets, export format decisions

**怎么用**

```
用 /blender-director 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 📘 Blender 建模交付

`/blender-modeling`

Blender 建模与交付教程：决策树选形、流水线（白模到精修）、参考图量测、装配验收与导出。

**怎么用**

```
用 /blender-modeling 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

> 这个技能由运行时注册，本机没有独立文件；触发方式与其他技能相同。

---

### 🧰 Blender 核心建模

`/blender-modeler`

Blender 核心建模：编辑模式、修改器、集合、精确建模与场景组织，适合白模与清理。

**适用场景**（来自技能自身说明）

- Blockouts and primary/secondary shape passes
- General mesh editing not covered by discipline specialists
- Scene organization, collections, instances
- Modifier stack management

**怎么用**

```
用 /blender-modeler 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🔎 Blender 质检放行

`/qa-review`

Blender 资产的生产质检门：视口截图、校验清单、命名审计与放行/打回结论。

**适用场景**（来自技能自身说明）

- Before export or handoff
- After major modeling/lookdev milestones
- Reference-match final compare
- Periodic scene health checks

**怎么用**

```
用 /qa-review 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### ⚖️ Blender 资产优化

`/asset-optimization`

按面数、拓扑、UV 效率、材质数与命名校验并优化 Blender 资产，导出前必过。

**适用场景**（来自技能自身说明）

- Before every export
- After modeling complete
- LOD generation
- Scene-wide performance audit

**怎么用**

```
用 /asset-optimization 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 📶 LOD 分级

`/lod-pipeline`

生成与校验 LOD：命名规则、屏幕尺寸目标与减面策略，用于游戏网格。

**适用场景**（来自技能自身说明）

- Game assets needing LOD0–N
- Batch LOD for modular kits
- Before Unity/Unreal/Godot export

**怎么用**

```
用 /lod-pipeline 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🔁 重拓扑

`/retopology`

为动画ready 做生产级重拓扑：四边面为主、布线与面数效率。

**适用场景**（来自技能自身说明）

- After sculpting high-poly characters/creatures
- Before rigging any deforming mesh
- Poly reduction while preserving silhouette
- Fixing topology from boolean or scan cleanup

**怎么用**

```
用 /retopology 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🗺️ UV 展开

`/uv-workflow`

生产级 UV：接缝布置、UV 打包、纹素密度、UDIM、光照贴图与模块化布局。

**适用场景**（来自技能自身说明）

- After topology locked, before texturing
- Modular kit UV atlas planning
- Lightmap UV channel setup
- UDIM workflows for hero assets

**怎么用**

```
用 /uv-workflow 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🖼️ 贴图流程

`/texture-workflow`

生产贴图流程：图集、烘焙 AO/曲率/法线/粗糙度、贴花与贴图内存优化。

**适用场景**（来自技能自身说明）

- Baking sculpt detail to normal maps
- Creating texture atlases for modular kits
- PBR texture set generation
- Decal placement and blending

**怎么用**

```
用 /texture-workflow 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🎨 材质制作

`/materials`

Blender PBR 与风格化材质：金属、木、混凝土、织物、玻璃、污渍与程序化着色。

**适用场景**（来自技能自身说明）

- Look development after UVs
- Procedural material creation
- Master material library setup
- Material variation from shared masters

**怎么用**

```
用 /materials 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 💡 灯光

`/lighting`

电影与游戏灯光：三点布光、HDRI、恐怖光、体积光、轮廓光与情绪照明。

**适用场景**（来自技能自身说明）

- Scene look development
- Cinematic renders and portfolio shots
- Horror atmosphere setup
- Game lighting blockout (baked or dynamic)

**怎么用**

```
用 /lighting 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🔬 外观开发

`/lookdev`

外观开发循环：材质+灯光+相机反复截图比对，直到着色读数正确。

**适用场景**（来自技能自身说明）

- Finalizing asset shading before export/portfolio
- Turntable / grey shader checks
- Matching material references
- Bridging `materials` and `lighting` intentionally

**怎么用**

```
用 /lookdev 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🎞️ 渲染输出

`/rendering`

Cycles 与 Eevee 渲染：采样、降噪、相机、渲染通道、色彩管理与渲染优化。

**适用场景**（来自技能自身说明）

- Final portfolio/cinematic renders
- Look development validation
- Render pass output for compositing
- Game asset preview renders (Turntable)

**怎么用**

```
用 /rendering 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🧪 合成

`/compositing`

Blender 合成器：beauty 叠加、渲染通道、调色、辉光与交付输出。

**适用场景**（来自技能自身说明）

- Final beauty composites from Cycles/Eevee
- Grade, glare, vignette, chromatic subtlety
- Pass recombination (diffuse, glossy, volume, cryptomatte)
- Shot delivery plates

**怎么用**

```
用 /compositing 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🎥 电影运镜

`/camera-cinematography`

电影级镜头：构图、镜头焦段、景别与镜头语言，超出基础渲染设置。

**适用场景**（来自技能自身说明）

- Cinematic stills and turntables with purpose
- Animated camera moves (dolly, crane, orbit, handheld)
- Matching reference camera / lens feel
- Shot layout for lookdev and portfolio

**怎么用**

```
用 /camera-cinematography 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🏃 动画制作

`/animation`

游戏可用动画：走跑待机循环、战斗、机械动画、约束、曲线编辑器与 NLA 工作流。

**适用场景**（来自技能自身说明）

- Character locomotion (walk, run, idle)
- Combat animations
- Mechanical/prop animation
- Camera animation

**怎么用**

```
用 /animation 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🦴 骨骼绑定

`/rigging`

生产级绑定：骨架、IK/FK、约束、权重绘制、机械绑定、面部绑定与驱动器。

**适用场景**（来自技能自身说明）

- Character/creature deformation rigs
- Mechanical constraint rigs
- Facial expression rigs
- Prop rigs (doors, vehicles, weapons)

**怎么用**

```
用 /rigging 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🗿 雕刻

`/sculpting`

Blender 雕刻：Dyntopo、多分辨率、笔刷、alpha 流程、褶皱与破损细节。

**怎么用**

```
用 /sculpting 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 👗 布料模拟

`/cloth-sim`

服装白模、布料模拟、固定组与烘焙到形态键或缓存，用于角色与道具。

**适用场景**（来自技能自身说明）

- Dresses, capes, coats, flags, banners
- Character clothing that needs drape
- Baking sim to shape keys or Alembic/USD caches
- Pre-roll settling before animation export

**怎么用**

```
用 /cloth-sim 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 💈 毛发梳理

`/hair-groom`

毛发梳理：曲线、粒子毛发、几何节点与游戏发片工作流。

**适用场景**（来自技能自身说明）

- Character scalp hair, beards, brows
- Creature fur / mane / whiskers
- Game hair-card generation and placement
- Cinematic curve/particle grooms

**怎么用**

```
用 /hair-groom 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🕸️ 几何节点

`/geometry-nodes`

几何节点做程序化建模、散布、植被、建筑、管线与可复用节点组。

**适用场景**（来自技能自身说明）

- Scatter systems (rocks, vegetation, debris)
- Parametric buildings, roads, pipes, cables
- Procedural variation without unique modeling
- Kit assembly with randomization

**怎么用**

```
用 /geometry-nodes 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### ⚙️ 程序化建模

`/procedural-modeling`

用几何节点与修改器生成石头、建筑、植被、道路、地形、管道与科幻面板。

**适用场景**（来自技能自身说明）

- Rocks, cliffs, terrain features
- Modular building generation
- Road and path systems
- Pipe/cable networks

**怎么用**

```
用 /procedural-modeling 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 💣 物理模拟

`/physics-sim`

刚体、软体与破坏模拟：约束、细胞破碎碎片与烘焙缓存。

**适用场景**（来自技能自身说明）

- Rigid body interactions and collapses
- Soft body jiggle / rubber / simple soft props
- Destruction and debris (cell fracture / pre-cut shards)
- Pre-vis physics before VFX polish

**怎么用**

```
用 /physics-sim 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🔥 特效

`/vfx-fx`

电影与游戏特效：烟、火、粒子、拖尾与几何节点 FX 搭建。

**适用场景**（来自技能自身说明）

- Smoke, fire, dust, sparks, debris
- Magic / sci-fi energy FX
- Muzzle flashes, trails, impacts
- Geometry Nodes driven particle systems

**怎么用**

```
用 /vfx-fx 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🧱 碰撞代理

`/collision-proxy`

制作碰撞代理：UCX/UHX 命名、凸包、胶囊体与简易碰撞网格。

**适用场景**（来自技能自身说明）

- Game physics / blocking volumes
- Unreal UCX export
- Unity mesh or primitive colliders
- Hitboxes for interactables

**怎么用**

```
用 /collision-proxy 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 📤 导出流程

`/export-pipeline`

从 Blender 导出到 FBX、GLTF、OBJ、USD、Alembic，校验缩放、轴心、朝向、法线与动画。

**适用场景**（来自技能自身说明）

- Final asset delivery
- Engine import preparation
- Animation/rig export
- Batch export of modular kits

**怎么用**

```
用 /export-pipeline 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🎯 Godot 模型导出

`/godot-export`

把网格与动画按 Godot 4.x 要求导出：优先 GLTF/GLB，修正缩放、材质、动画片段与碰撞。

**怎么用**

```
用 /godot-export 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🎯 Unity 模型导出

`/unity-export`

把模型按 Unity 要求导出：缩放、朝向、材质、人形/通用骨骼、LOD 与碰撞导入。

**适用场景**（来自技能自身说明）

- Shipping assets to Unity
- Humanoid character export
- Prefab-oriented mesh splits and LODs

**怎么用**

```
用 /unity-export 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🎯 Unreal 模型导出

`/unreal-export`

把模型按 Unreal 要求导出：FBX 缩放、LOD、UCX 碰撞、插槽、材质与骨骼网格。

**适用场景**（来自技能自身说明）

- Static mesh or skeletal mesh to Unreal
- UCX/UCLX collision export
- LOD chain import
- Socket / pivot setup for gameplay

**怎么用**

```
用 /unreal-export 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🏗️ 场景装配

`/scene-assembly`

大场景布局：集合、链接、覆盖、面向流式的组织与成套装配。

**适用场景**（来自技能自身说明）

- Levels, dioramas, cinematic sets
- Assembling modular kits into spaces
- Library linking / collection instances
- Outliner structure for team scenes

**怎么用**

```
用 /scene-assembly 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 🪑 场景陈设

`/set-dressing`

室内外陈设与环境叙事：道具密度、叙事簇与可读性规则。

**适用场景**（来自技能自身说明）

- Interior/exterior dressing passes
- Narrative prop clusters
- Avoiding empty or overstuffed spaces
- After modular layout is locked

**怎么用**

```
用 /set-dressing 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

### 📺 世代画风

`/visual-console-eras`

按世代做视觉方向：PS1–PS5 风格线索、街机、DOS、CRT、VHS 与胶片颗粒呈现。

**怎么用**

```
用 /visual-console-eras 处理：

【对象】要做什么（角色/道具/环境/载具）
【参考】<给参考图路径或描述>
【目标引擎】Godot / Unity / Unreal / 只渲染
【面数预算】低模 <5k / 中模 / 高模
【交付】.blend / GLB / FBX / 渲染图
```

---

[← 返回总览](../README.md)
