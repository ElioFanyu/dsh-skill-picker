# 玩法机制（5 个技能）

> 这组解决：AI、输入、存档、生成等具体机制

[← 返回总览](../README.md)

---

## 怎么跟这组技能说话

描述症状或明确的机制需求。这类技能强在「有确定答案」，不必铺垫。

**通用模板**

```
用 /技能名 帮我：

【要做的事】实现/修复 XX 机制
【现状】现在表现为 XX
【引擎】Godot / Unity
【约束】性能要求、是否需要可复现（seed）
```

**实际例子**

```
用 /save-systems 帮我：
要做的事：加存档系统
现状：目前没有，玩到一半退出全丢
引擎：Godot
约束：要防崩溃损坏，旧存档升级后还能读
```

---

## 技能清单

### 🤖 游戏 AI 设计

`/game-ai`

设计敌人与 NPC AI：选 FSM / 行为树 / 效用 / GOAP，并做感知、转向与 A* 寻路。

**适用场景**（来自技能自身说明）

- Choose a decision model, or fix one that has grown into flag soup.
- Build or debug an FSM, perception, steering, A* on a grid or graph, or a flow field.
- Diagnose agents that get stuck, oscillate, react unfairly fast or see through walls.

**怎么用**

```
用 /game-ai 帮我：

【要做的事】实现/修复 XX 机制
【现状】现在表现为 XX
【引擎】Godot / Unity
【约束】性能要求、是否需要可复现（seed）
```

---

### 🌳 行为树与效用 AI

`/ai-behavior-trees-utility-ai`

与引擎无关的行为树与效用 AI 代码：黑板、响应式复合节点、装饰器与响应曲线打分。

**适用场景**（来自技能自身说明）

- Build or fix a reusable BT runtime: Blackboard, leaves, composites, decorators.
- Build a utility decider: curves, considerations, a selector with hysteresis.
- Combine them: a BT branch that hands a graded choice (which attack, which target) to utility.

**怎么用**

```
用 /ai-behavior-trees-utility-ai 帮我：

【要做的事】实现/修复 XX 机制
【现状】现在表现为 XX
【引擎】Godot / Unity
【约束】性能要求、是否需要可复现（seed）
```

---

### 🎛️ 输入系统

`/input-systems`

设计输入架构：具名动作、摇杆死区、按键缓冲、带冲突检测的改键，含 Godot InputMap 代码。

**适用场景**（来自技能自身说明）

- Designing an input layer: actions, per-device bindings, device detection and prompts.
- Stick handling: deadzones, response curves, sensitivity.
- Buffering discrete presses (attack during recovery, dodge, combo links, menu confirm).
- A rebinding screen with conflict handling, saved bindings and reset to defaults.

**怎么用**

```
用 /input-systems 帮我：

【要做的事】实现/修复 XX 机制
【现状】现在表现为 XX
【引擎】Godot / Unity
【约束】性能要求、是否需要可复现（seed）
```

---

### 💾 存档系统

`/save-systems`

与引擎无关的存档读档：序列化什么、槽位与自动存档、原子写入与版本迁移。

**适用场景**（来自技能自身说明）

- Persisting progress: stats, inventory ids, world flags, settings, positions, seeds.
- Save slots, quicksave, autosave, crash-safe writes, backups.
- Old saves failing after a code or content change.

**怎么用**

```
用 /save-systems 帮我：

【要做的事】实现/修复 XX 机制
【现状】现在表现为 XX
【引擎】Godot / Unity
【约束】性能要求、是否需要可复现（seed）
```

---

### 🌀 程序化生成

`/procedural-gen`

用 Python 做程序化生成：可复现随机、地牢布局、波函数坍缩、噪声地形与战利品表。

**适用场景**（来自技能自身说明）

- Map, dungeon, cave, terrain or item-drop generators, in any engine.
- Results that must reproduce from a seed (debugging, daily challenges, shareable worlds).
- Validating generated content: reachable rooms, a safe spawn, a path to the exit, no key behind

**怎么用**

```
用 /procedural-gen 帮我：

【要做的事】实现/修复 XX 机制
【现状】现在表现为 XX
【引擎】Godot / Unity
【约束】性能要求、是否需要可复现（seed）
```

---

[← 返回总览](../README.md)
