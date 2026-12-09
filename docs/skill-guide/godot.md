# Godot（16 个技能）

> 这组解决：Godot 4.x 具体 API 与工程实践

[← 返回总览](../README.md)

---

## 怎么跟这组技能说话

说明 Godot 版本、你的节点结构、以及具体报错。这类技能会读你的工程，给出可运行的验证。

**通用模板**

```
用 /技能名 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

**实际例子**

```
用 /godot-physics 帮我：
引擎：Godot 4.7
目标：玩家子弹打中敌人要掉血
现状：area_entered 不触发，子弹直接穿过去
文件：res://scenes/bullet.tscn
要求：给出碰撞层配置 + 可验证的检查
```

---

## 技能清单

### 🕹️ Godot 脚本工程

`/godot-game-script-engineer`

Godot 4.x 玩法脚本专家：GDScript 2.0 类型安全、节点拆分、signal 解耦、Resource 建模与性能下沉。

**怎么用**

```
用 /godot-game-script-engineer 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

### 📜 GDScript 语言

`/godot-gdscript`

Godot 4.7 GDScript 2.0：静态类型、@export 与 @onready、await 协程，以及 3.x 代码迁移。

**怎么用**

```
用 /godot-gdscript 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

### 🏃 Godot 2D 移动

`/godot-2d-movement`

Godot 4.7 CharacterBody2D 移动：平台跳跃、俯视八向、斜坡与单向平台，附无头落地测试。

**怎么用**

```
用 /godot-2d-movement 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

### 🧊 Godot 3D 基础

`/godot-3d-essentials`

Godot 4.7 3D 场景搭建：Camera3D、光照、WorldEnvironment、材质、GridMap 与坐标变换。

**怎么用**

```
用 /godot-3d-essentials 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

### 🎞️ Godot 动画

`/godot-animation`

Godot 4.7 动画 API：AnimationPlayer、AnimationTree 状态机、AnimatedSprite2D 与 Tween。

**怎么用**

```
用 /godot-animation 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

### 🔊 Godot 音频

`/godot-audio`

Godot 4.7 音频 API：AudioStreamPlayer 2D/3D、总线布局、音量静音、复音、循环与播放位置。

**怎么用**

```
用 /godot-audio 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

### ©️ Godot C#

`/godot-csharp`

Godot 4.7 里的 C# 与 .NET：partial 节点类、PascalCase 生命周期、[Export] 与 [Signal] 及 csproj。

**怎么用**

```
用 /godot-csharp 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

### ✅ Godot 无头测试

`/godot-gdscript-headless-testing`

用 godot --headless 跑 GDScript 测试与 SceneTree runner，失败返回非零，让 CI 卡住合并。

**怎么用**

```
用 /godot-gdscript-headless-testing 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

### 🌐 Godot 联机

`/godot-multiplayer`

Godot 4.7 高层联机：ENet 建立加入、@rpc 与 rpc_id()、MultiplayerSpawner 与 Synchronizer。

**适用场景**（来自技能自身说明）

- Hosting/joining over ENet, writing RPCs, assigning per-node authority, or

**怎么用**

```
用 /godot-multiplayer 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

### 🌲 Godot 场景树

`/godot-nodes-scenes`

Godot 4.7 场景树结构：可复用 .tscn、instantiate()、autoload，以及断链 res:// 与 uid 检查。

**适用场景**（来自技能自身说明）

- Structuring `.tscn` scenes, instancing a `PackedScene` (bullets, enemies, UI), or
- Debugging `get_node()` / `$Path` returning `null`, "Attempt to call on a previously

**怎么用**

```
用 /godot-nodes-scenes 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

### ⚙️ Godot 物理

`/godot-physics`

Godot 4.7 物理 API：刚体与 Area、碰撞层与掩码、受击盒信号、RayCast 与空间查询、Jolt。

**适用场景**（来自技能自身说明）

- Choosing a body type, setting layers/masks so the right things collide, overlap

**怎么用**

```
用 /godot-physics 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

### 🗃️ Godot 资源

`/godot-resources`

Godot 4.7 数据驱动：自定义 Resource、class_name 与 @export、.tres、共享引用与 duplicate_deep()。

**适用场景**（来自技能自身说明）

- Items, stats, enemy configs, dialogue lines or level metadata as data files; custom

**怎么用**

```
用 /godot-resources 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

### 💠 Godot 着色器

`/godot-shaders`

Godot 4.7 着色语言：canvas_item、spatial 与粒子着色器、内置量、ShaderMaterial 接线与编译检查。

**适用场景**（来自技能自身说明）

- Writing or porting `.gdshader` code, fixing a `SHADER ERROR`, wiring a

**怎么用**

```
用 /godot-shaders 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

### 📡 Godot 信号分组

`/godot-signals-groups`

Godot 4.7 信号与节点组：类型化信号、Callable 连接、一次性与延迟连接、事件总线与 call_group。

**适用场景**（来自技能自身说明）

- A node must announce "something happened" (player died, item picked up, wave
- A whole category of nodes needs one call ("pause all enemies", "save every

**怎么用**

```
用 /godot-signals-groups 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

### 🧱 Godot 瓦片地图

`/godot-tilemap`

Godot 4.7 TileMapLayer 与 TileSet：图集源、数据层、地形自动拼接与运行时 set_cell。

**适用场景**（来自技能自身说明）

- 2D levels on a tile grid, configuring a `TileSet` (collision, navigation, custom data,
- Migrating a `TileMap` node (one node, many layers) to `TileMapLayer` nodes.

**怎么用**

```
用 /godot-tilemap 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

### 🪟 Godot UI 控件

`/godot-ui-control`

Godot 4.7 Control 节点：锚点、容器、Theme 与 StyleBox、焦点邻居与拉伸，附无头布局检查。

**适用场景**（来自技能自身说明）

- HUDs, menus, inventories, dialog boxes or settings screens built from `Control` nodes;

**怎么用**

```
用 /godot-ui-control 帮我：

【引擎】Godot 4.7（若版本不同请写清）
【目标】实现/修复 XX
【现状】<贴报错或场景结构>
【文件】res://scenes/player.tscn
【要求】改完能在无头模式验证
```

---

[← 返回总览](../README.md)
