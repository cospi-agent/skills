---
name: weekly-report
category: productivity
description: 把本周工单与台账整理成周报(数据来自 cospi ls/usage,零臆造)
---

# 周报汇总

1. 运行 `cospi usage` 取本周五维台账(calls/in/out/cost 与 stage 时长),运行 `cospi ls` 取工单清单;
2. 按「完成 / 进行中 / 阻塞」三段组织;每条只引用真实 ticket id 与状态,不臆造数字;
3. 阻塞段必须写明下一步动作与责任人;
4. 输出 Markdown,含一张汇总表(id | 主题 | 状态 | 用量)。
