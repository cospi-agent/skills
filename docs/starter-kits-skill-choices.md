# Starter Kits 推荐勾选清单

供主仓 `packages/cli/templates/kits/{personal,team}/template.json`(及 `builtin/` 副本)同步参考。条目形制 `{ name, default?, note? }`;勾选语义(`template.ts` pickSelected):`default: true`=未传 `--skills` 时默认安装,`false`/缺省=仅 `cospi create --skills <名,…>` 指名时装,`--skills none`=一个不装,名字须在契约 skillChoices 内。

## personal(个人数字员工)

| skill | default | note 建议 | 理由 |
| --- | --- | --- | --- |
| daily-brief | true | 晨报/晚间收口(待办+工单+归档) | 与 self-review 定期复盘互补,日频刚需 |
| reading-digest | true | 长文拆解,沉淀入笔记/wiki | 与 local-notes-sync 入 wiki 链路直连 |
| spec-interview | false | 模糊需求→DESIGN 规格 | 开发型个人用户用;纯记录场景不需要 |
| incident-triage | false | 排障:时间线/台账→排障票 | 个人排障可用,非每日必需 |
| fn-authoring | false | 脚本沉淀为固化函数 | 只有使用 functions/ 的用户需要 |

现有 weekly-report / meeting-notes / project-retro 维持不动;三者缺 `default` 字段(=不默认安装),是否提为 `default: true` 由主仓定夺,不属本清单建议范围。

## team(团队协作)

| skill | default | note 建议 | 理由 |
| --- | --- | --- | --- |
| pr-description | true | PR/MR 描述,五段式对齐 git-mr | 与 git-mr 变更单出站同构,进化流直接受益 |
| bug-repro | true | 最小复现/失败断言/回归建议 | 与 code-review 配对,缺陷收敛前置 |
| dep-upgrade | true | 依赖升级风险评估与分步计划 | 团队依赖治理常规操作 |
| release-checklist | true | 发布前闸:测试/密钥扫描/依赖审计/回滚 | 与 ops-alert 告警消费闭环 |
| incident-triage | true | 排障:show 时间线→--triage 票 | 线上问题→排障票→永久修复工单闭环 |
| sql-review | false | SQL 迁移五项清单 | 仅 DB 团队需要 |
| adr-writing | false | ADR 五段,入 wiki 留痕 | 按团队决策留痕习惯选装 |
| fn-authoring | false | 脚本沉淀为固化函数 | 仅使用 functions/ 的团队需要 |
| daily-brief | false | 晨报/晚间收口 | 需要站会节奏的团队选装 |
| spec-interview | false | 需求收敛访谈 | 需求源头模糊的团队选装 |

现有 weekly-report / meeting-notes / code-review / magpie-mcp 维持不动。

## 同步步骤(主仓)

1. 按上表在两个模板(`templates/kits/<kit>/template.json` 与 `builtin/templates/kits/<kit>/template.json`)的 `skillChoices` 增补条目,note 用建议文案;
2. 名字必须与 skills 市场索引(skills.json)一致——本清单 11 个名字均已登记;
3. 跑主仓对应创建测试(`tools/create-test.mjs` 覆盖 `--skills` 选择)确认契约校验通过。
