---
name: adr-writing
category: knowledge
description: ADR 模板:背景/选项/决策/影响/回滚 + 写入 cospi wiki 留痕
---

# 架构决策记录(ADR)

适用:选型、架构变更、约定修订等需要留痕的决策;输入:决策主题、候选方案、约束条件。

1. 按 adr-template.md 五段成文:背景(问题与约束,一屏内)→ 选项(≥2 个,各自取舍)→ 决策(选哪个、为什么)→ 影响(引入/放弃什么、后续约束)→ 回滚(怎么退、退出成本);状态行:proposed | accepted | superseded(指向替代 ADR);
2. 编号命名 `docs/adr/NNNN-标题.md`,NNNN 递增;决策语句直陈,不写"讨论后觉得";
3. 入 wiki:文件随知识同步进 wiki 后 `cospi wiki --page <repo>/<path.md>` 验证可见,`cospi wiki --acl <repo>/<path.md> <persons|public>` 收口权限;`cospi wiki "ADR <关键词>"` 确认可检索;
4. 挂接:相关工单/MR 描述引用 ADR 编号;被替代时改旧 ADR 状态并指新编号,不删旧页。

输出:一页 ADR(Markdown 五段,模板见 adr-template.md)+ wiki 页路径。
