# 平台扩展（13 个技能）

> 这组解决：DSH 自身、记忆、插件、技能

[← 返回总览](../README.md)

---

## 怎么跟这组技能说话

这类技能是「元技能」——查 DSH 自身、管记忆、查插件。说清你要做什么。

**通用模板**

```
用 /技能名 处理：

【目的】查功能 / 装插件 / 存记忆 / 写技能
【具体问题】
【当前状态】<报错或现状>
```

**实际例子**

```
用 /dsh-doc 查：
目的：查功能
具体问题：DSH 的插件能不能自定义侧边栏图标
当前状态：没有任何插件做过
```

---

## 技能清单

### 📖 DSH 使用手册

`/dsh-doc`

查 DSH 自身的功能、设置、插件、预设、工具与 Cordis API，也用于升级插件或 profile。

**怎么用**

```
用 /dsh-doc 处理：

【目的】查功能 / 装插件 / 存记忆 / 写技能
【具体问题】
【当前状态】<报错或现状>
```

---

### 🧰 官方插件速查

`/official-plugins`

回答「这个功能有没有、能不能做到、去哪开」：查 DSH 可选插件覆盖的工具、输入、终端等能力。

**怎么用**

```
用 /official-plugins 处理：

【目的】查功能 / 装插件 / 存记忆 / 写技能
【具体问题】
【当前状态】<报错或现状>
```

---

### 📑 自定义页面提案

`/personalized-pages`

当你想在 DSH 里要一个页面、标签页、面板或小工具时，先按规范把方案提出来再实施。

**怎么用**

```
用 /personalized-pages 处理：

【目的】查功能 / 装插件 / 存记忆 / 写技能
【具体问题】
【当前状态】<报错或现状>
```

---

### ✍️ 技能编写指南

`/skill-creator`

教你写好一个技能：结构、触发描述、知识组织与可复用工作流。

**怎么用**

```
用 /skill-creator 处理：

【目的】查功能 / 装插件 / 存记忆 / 写技能
【具体问题】
【当前状态】<报错或现状>
```

---

### 🔁 自我改进经验库

`/self-improving-agent`

记录并维护踩过的坑、被纠正的假设与失效知识，下次先查再用，并定期复核有效性。

**怎么用**

```
用 /self-improving-agent 处理：

【目的】查功能 / 装插件 / 存记忆 / 写技能
【具体问题】
【当前状态】<报错或现状>
```

---

### 🏷️ DSH 署名徽章

`/dsh-badge`

给文档、PR 或产出物加上「powered by dsh」徽章与可复用代码片段。

**适用场景**（来自技能自身说明）

- For GitHub or GitLab Markdown, use the Shields.io URL and link it to the project URL unless the user asks for an unlinked image.
- For Feishu and other systems that import remote images unreliably, upload `dsh-badge.png` from this skill directory instead of generating another badge.
- Preserve the badge's 121×20 dimensions and aspect ratio.
- Place the badge at the end of the attributed document or section unless the user specifies another position.

**怎么用**

```
用 /dsh-badge 处理：

【目的】查功能 / 装插件 / 存记忆 / 写技能
【具体问题】
【当前状态】<报错或现状>
```

---

### 🧠 Hindsight 记忆

`/hindsight-coding-agent`

读写跨会话的编码记忆，按仓库配置知识库，排查记忆相关问题。

**怎么用**

```
用 /hindsight-coding-agent 处理：

【目的】查功能 / 装插件 / 存记忆 / 写技能
【具体问题】
【当前状态】<报错或现状>
```

---

### 🗂️ OpenViking 记忆

`/openviking-memory`

用 OpenViking 持久上下文：提到「上次那件事」、要记住或遗忘、给文件链接仓库时用它。

**怎么用**

```
用 /openviking-memory 处理：

【目的】查功能 / 装插件 / 存记忆 / 写技能
【具体问题】
【当前状态】<报错或现状>
```

---

### 🧳 OpenViking 技能库

`/openviking-skills`

查找、使用、创建、安装、分享与迁移存在 OpenViking 里的技能。

**怎么用**

```
用 /openviking-skills 处理：

【目的】查功能 / 装插件 / 存记忆 / 写技能
【具体问题】
【当前状态】<报错或现状>
```

---

### 📏 OpenViking 规则检索

`/openviking-rule-search`

取回适用的 OpenViking 规则并检查是否符合，适合行动前确认约束。

**怎么用**

```
用 /openviking-rule-search 处理：

【目的】查功能 / 装插件 / 存记忆 / 写技能
【具体问题】
【当前状态】<报错或现状>
```

---

### 📚 OpenViking 经验

`/ov-experience-memory`

在可执行、多步或涉及工具的工作前取回经验记忆，提高可靠性。

**怎么用**

```
用 /ov-experience-memory 处理：

【目的】查功能 / 装插件 / 存记忆 / 写技能
【具体问题】
【当前状态】<报错或现状>
```

---

### 🩺 OpenViking 体检

`/ov-memory-doctor`

诊断修复 OpenViking 集成：插件启用、钩子、MCP、配置与服务器连通性。

**怎么用**

```
用 /ov-memory-doctor 处理：

【目的】查功能 / 装插件 / 存记忆 / 写技能
【具体问题】
【当前状态】<报错或现状>
```

---

### 🛠️ TapTap Maker

`/taptap-maker`

TapTap Maker 本地游戏开发：创建同步项目、开发 UrhoX 游戏、提交构建与查玩家反馈。

**怎么用**

```
用 /taptap-maker 处理：

【目的】查功能 / 装插件 / 存记忆 / 写技能
【具体问题】
【当前状态】<报错或现状>
```

---

[← 返回总览](../README.md)
