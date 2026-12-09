# 系统环境（1 个技能）

> 这组解决：系统级排障

[← 返回总览](../README.md)

---

## 怎么跟这组技能说话

系统类技能靠具体报错定位，一定贴原始错误文本。

**通用模板**

```
用 /技能名 排查：

【现象】具体报什么错
【路径】操作的是哪个目录
【已试过】
```

**实际例子**

```
用 /diagnose-windows-sandbox-acl 排查：
现象：写文件到 D:\Workspace\Games\out 被拒绝
路径：D:\Workspace\Games\out
已试过：手动新建文件夹也不行
```

---

## 技能清单

### 🛡️ Windows 沙箱权限诊断

`/diagnose-windows-sandbox-acl`

排查 Windows 上意外的沙箱拒绝访问，检查并修复相关目录 ACL。

**怎么用**

```
用 /diagnose-windows-sandbox-acl 排查：

【现象】具体报什么错
【路径】操作的是哪个目录
【已试过】
```

---

[← 返回总览](../README.md)
