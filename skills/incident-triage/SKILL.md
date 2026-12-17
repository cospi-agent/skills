---
name: incident-triage
category: devtools
description: 排障流程:cospi show 时间线/台账 → --triage 排障票 → 根因/影响/止血/永久修复
---

# 排障

适用:线上异常、工单卡死、用量异常的定位收敛;输入:现象描述、ticket id(如有)、时间范围。

1. 事实先行:`cospi show <ticket>` 读时间线(阶段与耗时)、assignments 错误、ledger 台账(UNKNOWN 显式不并 0);`cospi ls [--stage s]` 圈同类票;`cospi usage` 对异常用量;只引用真实记录,不猜;
2. 开排障票:`cospi submit --triage "<现象+已知事实+时间范围>" --max-calls N --max-tokens N`(票级硬顶必给,防排障失控);
3. 轮次纪律:反问必给候选 `cospi triage ask --ticket <id> --question q --options a,b --default a`,人答 `cospi triage reply --ticket <id> --choice x`;每轮裁决 `cospi triage decide --ticket <id> --json '{"symptoms_total":N,"symptoms_covered":N,"retained":N,"excluded":N,"excluded_evidenced":N}'`(宿主判定,不信任模型自评);
4. 证据链:无有效证据的假设降级 pending_hypotheses 不进正文;排除必须有证据(excluded_evidenced);症状全覆盖且唯一根因(retained=1)才 conclude,否则继续或 escalate。

输出:排障报告四段——根因(带证据)/影响面(票/用户/账)/止血(即时动作)/永久修复(转 `cospi submit` 工单并回填 ticket id)。
