# cospi 官方技能仓(Skill Store)

[English](./README.md) | **简体中文**

`cospi skill` 的官方市场索引仓(issue#59):根目录 [skills.json](./skills.json) 是索引,每个 skill 一个 `skills/<name>/` 子目录(**只有 `SKILL.md` 等指示文件,不放脚本**——skill 只落盘、由 Agent 按指示使用,绝不执行)。

## 用法

```bash
cospi skill market                       # 浏览目录
cospi skill inspect weekly-report        # 看 SKILL.md 全文与文件清单(装前审查)
cospi skill install weekly-report        # 整目录哈希校验后落 skills/ + skills.lock.json
cospi skill update weekly-report         # 有更新才覆写;用户改过=拒覆盖报冲突
cospi skill remove weekly-report         # 只删 lock 登记且未被用户改过的文件
cospi skill source add corp https://…/skills.json   # 自建市场(多源并存)
cospi create demo --template personal --skills weekly-report   # 创建时装
```

自定义拉取面:`COSPI_SKILLS_URL=<skills.json URL>`(本地静态服务/镜像)。

## 技能目录

| Skill | 版本 | 说明 |
| --- | --- | --- |
| `adr-writing` | 1.0.0 | ADR 模板:背景/选项/决策/影响/回滚 + 写入 cospi wiki 留痕 |
| `bug-repro` | 1.0.0 | 缺陷最小复现:最短复现步骤/失败断言/回归测试建议 |
| `code-review` | 1.0.0 | 代码评审清单 |
| `daily-brief` | 1.0.0 | 晨报与晚间收口:待办+近期工单+归档摘要,零臆造 |
| `dep-upgrade` | 1.0.0 | 依赖升级:风险评估/变更点/测试策略/分步计划 |
| `doc-writing` | 1.0.0 | 文档写作:一屏一结论、示例可跑 |
| `fn-authoring` | 1.0.0 | 把已验证脚本沉淀为 functions/ 固化函数:最小 allowHosts、超时/制品预算、密钥红线、deploy/invoke 验证 |
| `incident-triage` | 1.0.0 | 排障流程:cospi show 时间线/台账 → --triage 排障票 → 根因/影响/止血/永久修复 |
| `magpie-mcp` | 1.0.0 | 用 magpie 接 MCP 的引导 |
| `meeting-notes` | 1.0.0 | 会议纪要:决议/待办/风险三段式 |
| `pr-description` | 1.0.0 | 按 diff+验收生成 PR/MR 描述:变更摘要/验证命令/风险/回滚,与 git-mr 五段式对齐 |
| `project-retro` | 1.0.0 | 项目复盘:时间线→根因→改进项 |
| `reading-digest` | 1.0.0 | 长文拆解:要点沉淀成可入笔记/wiki 的摘要卡 |
| `release-checklist` | 1.0.0 | 发布前清单:类型/测试/密钥扫描/依赖审计/stage-builtin --check/变更日志/回滚方案 |
| `spec-interview` | 1.0.0 | 结构化追问把模糊需求收敛成 DESIGN 规格:背景/方案/验收/非目标 |
| `sql-review` | 1.0.0 | SQL 迁移评审:迁移安全/索引命中/锁表/回滚/幂等清单 |
| `weekly-report` | 1.0.0 | 把本周工单与台账整理成周报 |

> 唯一真源是 [skills.json](./skills.json);新增/更新 skill 请同步本表([提交流程](./CONTRIBUTING.md#5-提交流程)第 5 步)。

## 索引契约

`skills.json`:`skills[]` 条目 `{ name, version, description, path, sha256, category, author?, tags?, repo?, ref? }`。

- `sha256` = **整目录确定性哈希**(按相对路径排序,`relPath + \0 + fileBytes + \0` 依次 hash),不匹配拒装;
- `category` = **必填**,取封闭词表 `channels/automation/devtools/knowledge/runners/productivity`(issue#97);缺或词表外=拒装。词表单一真源 = [cospi 仓](https://github.com/cospi-agent/cospi) `packages/core/src/categories.ts` 的 `CATEGORY_IDS`,本仓 `categories.json` 是镜像——`tools/validate.mjs` 对账,漂移即拒;改词表=元数据变更,走校验门;
- `path` 指向仓内目录(`skills/<name>`);`repo`/`ref` 可选(缺省按索引 URL 反推 GitHub 仓);
- 四道安全硬闸(敏感文件/明文密钥/越权穿越/原子落盘)与 cospi 模板面同口径,**绝不含明文凭据**。

## 校验

```bash
node tools/validate.mjs   # 索引 ↔ 目录哈希/安全面/分类校验门(零依赖,CI 必跑)
```

新增 skill 请开 PR:`SKILL.md` 只写指示与自检清单,frontmatter 含 `name`/`description`/`category`(`category` 须在词表内且与 `skills.json` 条目一致);合入前重新生成 `skills.json` 的 `sha256` 并保证 `validate.mjs` 绿。

## 如何贡献

**完整贡献指南见 [CONTRIBUTING.md](./CONTRIBUTING.md)**:Skill 目录规范、SKILL.md 写作要求(适用场景/输入/步骤/输出格式)、安全红线(禁 `.env*`/私钥/`*.secret`、明文密钥、路径穿越、符号链接、真实内网地址;凭据只走 `env:VAR`)、索引与整目录 sha256 的可照做命令、提交流程与审核标准。

- 新 skill:先开 [新 Skill 提案](./.github/ISSUE_TEMPLATE/new-skill.yml) issue 对齐场景与边界,或小而明确时直接 PR;
- 内容错误/安装问题:用 [问题反馈](./.github/ISSUE_TEMPLATE/bug-report.yml) 模板;
- PR 按 [PR 模板](./.github/PULL_REQUEST_TEMPLATE.md) 清单自查,CI 全绿后进入审核。

### 技能提交示例

以 `daily-note` 为例,在仓根走四步:

**① 新建 `skills/daily-note/SKILL.md`**(front matter 三字段 + 正文四要素):

```markdown
---
name: daily-note
category: productivity
description: 把零散记录整理成结构化日报(事实优先,零臆造)
---

# 日报整理

**适用场景**:当天工单/记录有变动、要归拢成一页日报时;一次性问答不适用。
**输入**:当日 `cospi ls` 工单清单、`cospi usage` 台账、人工补充的事实要点。

1. 运行 `cospi ls` 取当日工单状态,运行 `cospi usage` 取当日用量;
2. 按「已完成 / 进行中 / 明日计划」归拢,只写已发生事实,不臆造数字;
3. 缺数据显式写「待补」。

**输出格式**:Markdown 表(段 | 条目 | 依据)。
```

**② 生成整目录 sha256**:在仓根运行 [CONTRIBUTING.md 索引与哈希](./CONTRIBUTING.md#4-索引与哈希) 的生成命令(目录参数换成 `skills/daily-note`),输出填进 `skills.json` 条目的 `sha256`。

**③ 登记 `skills.json`**:`{ name, version, description, path, sha256, category, author, tags }`。

**④ 校验并提交**:

```bash
node tools/validate.mjs   # 必须全绿
```

同步本页技能目录表,按 [PR 模板](./.github/PULL_REQUEST_TEMPLATE.md) 开 PR(完整版示例见 [CONTRIBUTING.md 附录](./CONTRIBUTING.md#附新建-skill-完整示例))。
