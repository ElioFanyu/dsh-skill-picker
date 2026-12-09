# 游戏类型（11 个技能）

> 这组解决：按品类设计玩法与手感

[← 返回总览](../README.md)

---

## 怎么跟这组技能说话

说清品类与手感诉求，直接描述「哪里不对」比说「优化一下」有效。

**通用模板**

```
用 /技能名 设计/排查：

【品类】平台跳跃 / 卡牌 / Roguelike …
【核心动词】玩家最常做的动作是什么
【当前问题】跳起来发飘 / 敌人太蠢 / 洗牌太随机
【期望效果】要什么手感
【引擎】Godot / Unity / 引擎无关
```

**实际例子**

```
用 /platformer 排查：
品类：2D 平台跳跃
核心动词：跳
当前问题：跳跃发飘，落地没有反馈，按跳没反应
期望：像蔚蓝那样精准，但更宽容
引擎：Godot 4.7
```

---

## 技能清单

### 🃏 卡牌与构筑

`/card-game`

设计卡牌与 deckbuilder：卡牌即数据加效果解释器、牌区、触发栈与可复现洗牌。

**适用场景**（来自技能自身说明）

- The core objects are cards moving between zones: deckbuilder, roguelike deckbuilder,
- Designing costs, draw, rewards, triggers, enemy intents or a scoring formula, or fixing

**怎么用**

```
用 /card-game 设计/排查：

【品类】平台跳跃 / 卡牌 / Roguelike …
【核心动词】玩家最常做的动作是什么
【当前问题】跳起来发飘 / 敌人太蠢 / 洗牌太随机
【期望效果】要什么手感
【引擎】Godot / Unity / 引擎无关
```

---

### 💬 分支对话系统

`/dialogue-systems`

用 Ink / Yarn Spinner / JSON 图做分支对话：台词、选项、条件、变量与本地化 ID。

**适用场景**（来自技能自身说明）

- Designing branching conversations, choice menus or narrative state that later lines read.
- Choosing between Ink, Yarn Spinner and a custom JSON/resource graph.
- Wiring a dialogue runtime into the game loop: advance, show choices, run commands, persist.

**怎么用**

```
用 /dialogue-systems 设计/排查：

【品类】平台跳跃 / 卡牌 / Roguelike …
【核心动词】玩家最常做的动作是什么
【当前问题】跳起来发飘 / 敌人太蠢 / 洗牌太随机
【期望效果】要什么手感
【引擎】Godot / Unity / 引擎无关
```

---

### 🔫 第一人称射击

`/fps-shooter`

设计射击战斗：命中扫描与抛射物、击杀耗时、伤害衰减、后坐力、开镜灵敏度与延迟补偿。

**适用场景**（来自技能自身说明）

- First-person games whose core verb is aim and shoot; also third-person shooters for the
- Tuning TTK, recoil, spread, falloff, fire rate or aim feel, or fixing shots that miss.

**怎么用**

```
用 /fps-shooter 设计/排查：

【品类】平台跳跃 / 卡牌 / Roguelike …
【核心动词】玩家最常做的动作是什么
【当前问题】跳起来发飘 / 敌人太蠢 / 洗牌太随机
【期望效果】要什么手感
【引擎】Godot / Unity / 引擎无关
```

---

### 🎯 平台跳跃

`/platformer`

设计 2D 平台跳跃：土狼时间、跳跃缓冲、可变跳跃高度、下落重力、墙角修正、墙跳与检查点。

**适用场景**（来自技能自身说明）

- Building a side-view game whose core verb is jumping between surfaces.
- Fixing feel: "floaty", "heavy", "the jump didn't register", "I fell off and couldn't jump",

**怎么用**

```
用 /platformer 设计/排查：

【品类】平台跳跃 / 卡牌 / Roguelike …
【核心动词】玩家最常做的动作是什么
【当前问题】跳起来发飘 / 敌人太蠢 / 洗牌太随机
【期望效果】要什么手感
【引擎】Godot / Unity / 引擎无关
```

---

### 🧩 解谜玩法

`/puzzle`

设计网格与逻辑解谜：三消连锁、推箱子、唯一解谜题、精确撤销与求解器验关。

**适用场景**（来自技能自身说明）

- The player changes a discrete board with moves and the board resolves by rules: matching,
- Writing a solver or generator, ordering levels by difficulty, fixing undo or soft-locks.

**怎么用**

```
用 /puzzle 设计/排查：

【品类】平台跳跃 / 卡牌 / Roguelike …
【核心动词】玩家最常做的动作是什么
【当前问题】跳起来发飘 / 敌人太蠢 / 洗牌太随机
【期望效果】要什么手感
【引擎】Godot / Unity / 引擎无关
```

---

### ☠️ Roguelike 循环

`/roguelike`

设计单局制 Roguelike：局内结构、永久死亡、局外成长、种子与每日挑战、回合顺序与视野。

**适用场景**（来自技能自身说明）

- A game where each run starts fresh, death ends it, and content is regenerated: a
- Deciding permadeath versus meta-progression, run length and act structure, seeds and daily

**怎么用**

```
用 /roguelike 设计/排查：

【品类】平台跳跃 / 卡牌 / Roguelike …
【核心动词】玩家最常做的动作是什么
【当前问题】跳起来发飘 / 敌人太蠢 / 洗牌太随机
【期望效果】要什么手感
【引擎】Godot / Unity / 引擎无关
```

---

### ⚔️ RPG 数值

`/rpg`

设计 RPG 进阶与战斗数值：带修正器栈的属性、经验曲线、伤害公式、装备词缀与任务。

**适用场景**（来自技能自身说明）

- Character progression, combat math, item and equipment systems, loot rarity, quest tracking.
- Symptoms: buff or gear removal leaves the wrong stats, defense stacking makes enemies

**怎么用**

```
用 /rpg 设计/排查：

【品类】平台跳跃 / 卡牌 / Roguelike …
【核心动词】玩家最常做的动作是什么
【当前问题】跳起来发飘 / 敌人太蠢 / 洗牌太随机
【期望效果】要什么手感
【引擎】Godot / Unity / 引擎无关
```

---

### 🪓 生存与制作

`/survival-crafting`

设计生存制作循环：采集、配方与科技树、负重、腐坏、饥饿与温度、基地建造。

**适用场景**（来自技能自身说明）

- The player gathers resources, crafts tools and structures, manages needs and builds a base
- Tuning needs, recipes, carry limits, spoilage, building rules or raid pacing.

**怎么用**

```
用 /survival-crafting 设计/排查：

【品类】平台跳跃 / 卡牌 / Roguelike …
【核心动词】玩家最常做的动作是什么
【当前问题】跳起来发飘 / 敌人太蠢 / 洗牌太随机
【期望效果】要什么手感
【引擎】Godot / Unity / 引擎无关
```

---

### 🏰 塔防设计

`/tower-defense`

设计塔防：路线与迷宫寻路、波次节奏、索敌优先级、护甲与飞行克星、金币经济。

**适用场景**（来自技能自身说明）

- Towers attack waves on their own, the player spends earned currency to build, upgrade and
- Balancing waves and economy, choosing targeting modes, adding enemy types, fixing pathing.

**怎么用**

```
用 /tower-defense 设计/排查：

【品类】平台跳跃 / 卡牌 / Roguelike …
【核心动词】玩家最常做的动作是什么
【当前问题】跳起来发飘 / 敌人太蠢 / 洗牌太随机
【期望效果】要什么手感
【引擎】Godot / Unity / 引擎无关
```

---

### 📺 视觉小说

`/visual-novel`

用 Ren'Py 或任意引擎做视觉小说：路线与结局、随时存档、回顾、仅跳过已读与打字机文本。

**适用场景**（来自技能自身说明）

- The game is mostly reading text with character art, backgrounds and choices.
- Planning routes and endings, affection systems, save behaviour, backlog, skip and auto, or

**怎么用**

```
用 /visual-novel 设计/排查：

【品类】平台跳跃 / 卡牌 / Roguelike …
【核心动词】玩家最常做的动作是什么
【当前问题】跳起来发飘 / 敌人太蠢 / 洗牌太随机
【期望效果】要什么手感
【引擎】Godot / Unity / 引擎无关
```

---

### 🌐 联机运营游戏

`/build-live-game`

用 Unity Services 做后端驱动玩法：通行证、成就、云存档、排行榜、匹配、虚拟经济与反作弊。

**怎么用**

```
用 /build-live-game 设计/排查：

【品类】平台跳跃 / 卡牌 / Roguelike …
【核心动词】玩家最常做的动作是什么
【当前问题】跳起来发飘 / 敌人太蠢 / 洗牌太随机
【期望效果】要什么手感
【引擎】Godot / Unity / 引擎无关
```

---

[← 返回总览](../README.md)
