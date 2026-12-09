# 体验与表现（9 个技能）

> 这组解决：手感、音频、相机、性能、物理、着色器

[← 返回总览](../README.md)

---

## 怎么跟这组技能说话

说清「哪里不够爽」或「哪一帧看着不对」。这类技能靠症状定位。

**通用模板**

```
用 /技能名 改进：

【现状】现在打起来/看起来 XX
【不够的地方】没打击感 / 掉帧 / 相机抖
【目标】想要 XX 感觉
【平台】PC / 手机（决定性能预算）
```

**实际例子**

```
用 /game-feel 改进：
现状：攻击打上去像打棉花
不够的地方：没有打击感，怪不死的时候没反馈
目标：要那种每一刀都实的爽感
平台：PC
```

---

## 技能清单

### 💥 手感与打击感

`/game-feel`

给可用机制加手感：基于创伤值的震屏、命中停顿、缓动补间、挤压拉伸与击退。

**适用场景**（来自技能自身说明）

- A hit, jump, landing, dash, pickup, death or button press works but feels weak.
- Adding or tuning shake, hit-stop, easing, squash and stretch, flash, knockback, number pops.
- Deciding how much juice is enough, and adding reduce-shake and reduce-flash options.

**怎么用**

```
用 /game-feel 改进：

【现状】现在打起来/看起来 XX
【不够的地方】没打击感 / 掉帧 / 相机抖
【目标】想要 XX 感觉
【平台】PC / 手机（决定性能预算）
```

---

### 🎵 游戏音频设计

`/audio-design`

与引擎无关的音频技术：总线布局、分贝音量滑杆、响度、对白压音乐、自适应音乐与音效变化。

**适用场景**（来自技能自身说明）

- Design a bus layout, volume sliders, group effects and a loudness target.
- Duck music and ambience under voice or big impacts.
- Build adaptive music, SFX variation, or beat-quantized gameplay.

**怎么用**

```
用 /audio-design 改进：

【现状】现在打起来/看起来 XX
【不够的地方】没打击感 / 掉帧 / 相机抖
【目标】想要 XX 感觉
【平台】PC / 手机（决定性能预算）
```

---

### 🎥 摄像机系统

`/camera-systems`

做游戏摄像机：2D 跟随死区与前瞻、第三人称环绕、第一人称视角与分屏。

**适用场景**（来自技能自身说明）

- A 2D camera should follow smoothly, ignore small movements, lead motion and stay in bounds.
- A 3D third-person orbit or first-person look controller, or framing several targets.
- Fixing jitter, snapping, motion sickness or a camera that peeks past the level.

**怎么用**

```
用 /camera-systems 改进：

【现状】现在打起来/看起来 XX
【不够的地方】没打击感 / 掉帧 / 相机抖
【目标】想要 XX 感觉
【平台】PC / 手机（决定性能预算）
```

---

### ⚡ 性能优化

`/performance-optimization`

靠测量定位掉帧：CPU 还是 GPU 瓶颈，再取最大收益的修法（合批、对象池、GC 抖动）。

**适用场景**（来自技能自身说明）

- The frame rate is low or uneven, or a target (60 FPS desktop, 30 or 60 on mobile) is missed.
- Hitches: first-time effects, loading mid-game, periodic GC pauses, big fights.
- Choosing what to optimize, setting budgets, or adding a performance check to CI.

**怎么用**

```
用 /performance-optimization 改进：

【现状】现在打起来/看起来 XX
【不够的地方】没打击感 / 掉帧 / 相机抖
【目标】想要 XX 感觉
【平台】PC / 手机（决定性能预算）
```

---

### 🧲 物理调校

`/physics-tuning`

与引擎无关的物理调校：固定步长与插值、穿模用 CCD、阻尼、求解迭代与碰撞层矩阵。

**适用场景**（来自技能自身说明）

- Motion jitters, bodies tunnel through walls, stacks explode, joints shake, or speed depends on
- Deciding what runs in the fixed step and what in the render frame, and how to interpolate.
- Tuning gravity, mass, damping, restitution, solver iterations, sleeping and the layer matrix.

**怎么用**

```
用 /physics-tuning 改进：

【现状】现在打起来/看起来 XX
【不够的地方】没打击感 / 掉帧 / 相机抖
【目标】想要 XX 感觉
【平台】PC / 手机（决定性能预算）
```

---

### ✨ 着色器原理

`/shader-programming`

与引擎无关的着色器技术（GLSL，含 HLSL 对照）：消融、描边、菲涅尔边缘与后处理。

**适用场景**（来自技能自身说明）

- Designing or debugging an effect's maths: tint, scroll, dissolve, outline, rim, vignette,
- Reasoning about stages, spaces, interpolation and precision.
- Porting a shader between GLSL and HLSL, or between engines.

**怎么用**

```
用 /shader-programming 改进：

【现状】现在打起来/看起来 XX
【不够的地方】没打击感 / 掉帧 / 相机抖
【目标】想要 XX 感觉
【平台】PC / 手机（决定性能预算）
```

---

### 🔧 ShaderGraph 自定义节点

`/shader-graph-create-custom-node`

用 HLSL 生成 Unity Shader Graph 的自定义节点，或把已有 HLSL 包成反射函数节点。

**怎么用**

```
用 /shader-graph-create-custom-node 改进：

【现状】现在打起来/看起来 XX
【不够的地方】没打击感 / 掉帧 / 相机抖
【目标】想要 XX 感觉
【平台】PC / 手机（决定性能预算）
```

---

### 🎨 游戏美术筹划

`/create-game-assets`

规划、生成或选材并校验一致的游戏美术：风格指南、精灵、像素画、图集与授权记录。

**适用场景**（来自技能自身说明）

- Defining or refreshing an art direction, or writing a style guide other contributors follow.
- Producing a family of sprites, tiles, icons, backgrounds or textures that must match.
- Generating art with an image tool, or sourcing licensed packs, and making the result usable.
- Auditing what was generated or licensed before release.

**怎么用**

```
用 /create-game-assets 改进：

【现状】现在打起来/看起来 XX
【不够的地方】没打击感 / 掉帧 / 相机抖
【目标】想要 XX 感觉
【平台】PC / 手机（决定性能预算）
```

---

### 🧱 像素图原生重建

`/true-pixel`

把生图产出的像素风图片还原成原生分辨率 PNG：识别像素网格、指定精灵尺寸、透明边缘与色板。

**怎么用**

```
用 /true-pixel 改进：

【现状】现在打起来/看起来 XX
【不够的地方】没打击感 / 掉帧 / 相机抖
【目标】想要 XX 感觉
【平台】PC / 手机（决定性能预算）
```

---

[← 返回总览](../README.md)
