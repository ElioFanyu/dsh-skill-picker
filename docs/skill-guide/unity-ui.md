# Unity UI（5 个技能）

> 这组解决：Unity 三套 UI 系统

[← 返回总览](../README.md)

---

## 怎么跟这组技能说话

先说清理用哪套 UI 系统（uGUI / UI Toolkit / IMGUI），不确定就让 `ui` 判断。

**通用模板**

```
用 /技能名 处理界面：

【系统】uGUI / UI Toolkit / IMGUI / 不确定
【要做的界面】主菜单 / HUD / 设置面板
【现状】<现有结构或截图描述>
【改动】新增 / 调样式 / 调布局
```

**实际例子**

```
用 /ui-ugui 处理：
系统：uGUI
要做的界面：设置面板
现状：已有 Canvas，但没有 Layout Group，改分辨率就错位
改动：调布局让它自适应
```

---

## 技能清单

### 🖥️ Unity UI 总控

`/ui`

Unity 界面的入口：判断该用 UI Toolkit、uGUI 还是 IMGUI，并分析现有界面结构与样式。

**怎么用**

```
用 /ui 处理界面：

【系统】uGUI / UI Toolkit / IMGUI / 不确定
【要做的界面】主菜单 / HUD / 设置面板
【现状】<现有结构或截图描述>
【改动】新增 / 调样式 / 调布局
```

---

### 🪟 uGUI 画布

`/ui-ugui`

编辑与生成 uGUI：Canvas 层级、RectTransform、Layout Group 与预制体界面。

**怎么用**

```
用 /ui-ugui 处理界面：

【系统】uGUI / UI Toolkit / IMGUI / 不确定
【要做的界面】主菜单 / HUD / 设置面板
【现状】<现有结构或截图描述>
【改动】新增 / 调样式 / 调布局
```

---

### 🧾 UI Toolkit

`/ui-uitk`

编辑与生成 UXML/USS：flex 布局、UIElements、运行时绑定、自定义控件与 PanelSettings。

**怎么用**

```
用 /ui-uitk 处理界面：

【系统】uGUI / UI Toolkit / IMGUI / 不确定
【要做的界面】主菜单 / HUD / 设置面板
【现状】<现有结构或截图描述>
【改动】新增 / 调样式 / 调布局
```

---

### 🛠️ IMGUI 编辑器

`/ui-imgui`

维护旧式 IMGUI 编辑器代码：EditorWindow、自定义 Inspector、PropertyDrawer 与 OnGUI。

**适用场景**（来自技能自身说明）

- User is maintaining/updating **existing** IMGUI editor code (files with `OnGUI()`, `OnInspectorGUI()`)
- User **explicitly requests** IMGUI/immediate mode GUI
- Project exclusively uses IMGUI for all editor tools
- New editor windows (use UI Toolkit with `CreateGUI()` instead)

**怎么用**

```
用 /ui-imgui 处理界面：

【系统】uGUI / UI Toolkit / IMGUI / 不确定
【要做的界面】主菜单 / HUD / 设置面板
【现状】<现有结构或截图描述>
【改动】新增 / 调样式 / 调布局
```

---

### 🔲 Unity 精灵编辑

`/sprite-editor`

用 C# 编辑器脚本改精灵属性：矩形、边框、轴心、轮廓与自动/网格/等距切割。

**怎么用**

```
用 /sprite-editor 处理界面：

【系统】uGUI / UI Toolkit / IMGUI / 不确定
【要做的界面】主菜单 / HUD / 设置面板
【现状】<现有结构或截图描述>
【改动】新增 / 调样式 / 调布局
```

---

[← 返回总览](../README.md)
