# 贡献指南:如何贡献一个 Skill

感谢参与 [cospi 官方技能仓](./README.md)!本仓是 `cospi skill` 的官方市场索引仓:根目录 [skills.json](./skills.json) 是索引契约,每个 skill 一个 `skills/<name>/` 子目录。**Skill 只落盘指示文件,由 Agent 按 `SKILL.md` 使用,绝不执行**。

提交前通读本页;PR 请用 [PR 模板](./.github/PULL_REQUEST_TEMPLATE.md) 自查。讨论先行:新 skill 建议先开 [新 Skill 提案](./.github/ISSUE_TEMPLATE/new-skill.yml) issue。

- [1. Skill 目录规范](#1-skill-目录规范)
- [2. SKILL.md 写作要求](#2-skillmd-写作要求)
- [3. 安全红线](#3-安全红线)
- [4. 索引与哈希](#4-索引与哈希)
- [5. 提交流程](#5-提交流程)
- [6. 审核标准](#6-审核标准)
- [附:新建 Skill 完整示例](#附新建-skill-完整示例)

## 1. Skill 目录规范

```
skills.json                 索引(skills[] 条目;唯一真源,安装器只认它)
skills/<name>/SKILL.md      skill 主文件(必须)
skills/<name>/<资源>        可选静态资源(清单/模板/示例片段)
tools/validate.mjs          索引 ↔ 目录守卫(零依赖,CI 必跑)
```

- **命名**:目录名 = skill 名,须匹配 `^[a-z0-9][a-z0-9._-]{0,63}$`(`tools/validate.mjs` 与安装闸实校的形态);惯例只用小写字母/数字/连字符,如 `weekly-report`,不用空格/中文/大写。
- **单目录自包含**:skill 之间不互相引用、不依赖仓外文件或仓库其他路径;用户只装这一个目录就能用。
- **文件平铺**:文件直接放 `skills/<name>/` 下,不再嵌套子目录。
- **内容只落盘不执行**:主文件 `SKILL.md` 写指示;可选资源仅限静态指示材料(检查清单/输出模板/示例片段)。**不放任何可执行脚本**(`.sh`/`.py`/`.js`/`.mjs`/`.ts` 等)。

## 2. SKILL.md 写作要求

front matter 与写作风格照 [现有 skill](./skills/) 对齐,统一样式:

```markdown
---
name: weekly-report            # = 目录名 = skills.json 条目名,三者必须一致
category: productivity         # 封闭词表 channels/automation/devtools/knowledge/runners/productivity 之一
description: 把本周工单与台账整理成周报(一句话说清做什么、产出什么)
---
```

以 `tools/validate.mjs` 实际校验为准的口径:

- `name` 的形态约束由**索引条目**校验(`^[a-z0-9][a-z0-9._-]{0,63}$`);`name` 必须与目录名、`skills.json` 条目名三者一致,`description` 保持单行——这两条由审核把关,不一致即拒。
- `category` **必填且被机器校验**(front matter 与索引条目两处都要、须一致、须在封闭词表内,缺/词表外/不一致=FAIL 拒合入);front matter 其余键不被脚本解析。词表单一真源 = cospi 仓 `packages/core/src/categories.ts` 的 `CATEGORY_IDS`(本仓 `categories.json` 是镜像,`validate.mjs` 对账,漂移即拒);改词表=元数据变更,走校验门。
- `description` 写清场景与产出,不写营销话术;它是安装器市场列表与装前审查的第一印象。

正文四要素,缺一不可:

1. **适用场景**——什么时候用、什么时候**不用**;触发这个 skill 的典型任务长什么样(触发清晰度是审核硬项)。
2. **输入**——需要什么数据(`cospi ls`/`cospi usage` 输出、工单、人工口述…),从哪来、缺了怎么办。
3. **步骤**——编号步骤,一句话一步,粒度可照做;引用的 cospi 命令必须真实。
4. **输出格式**——产出的 Markdown 结构/表格列/清单形态,让人直接能交差。

引用命令须与主仓 `packages/cli/src/main.ts` 的 usage 行一致(下表已按 2026-12 主仓核对;写文档前照 usage 行复核,勿凭记忆):

| 命令 | 用途 |
| --- | --- |
| `cospi skill market` | 浏览市场目录 |
| `cospi skill inspect <name>` | 装前审查:`SKILL.md` 全文 + 文件清单 |
| `cospi skill install/update/remove <name>` | 安装/更新/卸载(整目录哈希校验后落盘) |
| `cospi skill list` | 已装 skill 清单 |
| `cospi skill source add\|remove\|use [--from 源]` | 多市场源管理 |
| `cospi ls` / `cospi usage` | 工单清单 / 五维台账(skill 的常见输入面) |
| `cospi create [dir] --template <t> --skills <a,b>` | 创建项目时装 skill |

其余子命令(`show`/`submit`/`triage`/`wiki`/`fn` 等)以主仓 `main.ts` 的 usage 行为准;示例里出现的每条命令都要能在 usage 行里找到。

## 3. 安全红线

逐条自查,任何一条命中即拒(PR 模板里有同样的清单):

- **敏感文件不入包**:`.env*` 全系、`*.secret`、`*.pem`/`*.key` 等证书与私钥、SSH 私钥(`id_rsa` 等)、`cospi.db*`、`credentials.json`/`oauth.json`/`principals.json`、`.npmrc`/`.netrc`/`.pypirc`。安装侧安全闸的名单只会更宽,别打擦边球。
- **零明文密钥**:JSON 配置里的 `key`/`token`/`secret`/`apiKey`/`app_secret`/`webhook_secret` 字段只能写 `env:VAR` 引用(安装后由环境变量解析,变量缺失即失败,fail-closed);任何脚本凭据同样只走 `env:VAR`。正文/资源里禁止出现真实凭据形态:GH token 前缀(`ghp_` 等)、`sk-` 类 API key、PEM 私钥块(`BEGIN … PRIVATE KEY` 头)。
- **无路径穿越**:文件名不含 `..`、不以 `/` 开头、不含盘符——skill 装进用户目录,越界即安全事件(安装闸直接拒)。
- **无符号链接**:目录里只收普通文件;符号链接不入哈希、安装前后不一致,一律不收。
- **无真实内网地址**:示例一律占位(`https://example.com`、`*.example` 域、192.0.2.x 等文档示例网段),不写真实内网域名/IP/URL、真实客户或员工信息。

机器兜底(`tools/validate.mjs` 实拦面):敏感文件名(`.env`/`*.secret`/`*.pem`/`cospi.db*`)、密钥特征文本、JSON 内联密钥字段(非 `env:` 前缀)、整目录哈希不匹配、`category` 缺失/词表外/frontmatter 与索引不一致;安装闸另有路径穿越、更宽敏感名单与 category 必填硬闸(缺/词表外拒装)。**符号链接、真实内网地址、脚本这几条机器不兜底,由审核把关——别赌漏网。**

## 4. 索引与哈希

`skills.json` 条目契约(字段与主仓 `skillstore.ts` 的 `SkillIndexEntry` 一致):

```json
{
  "name": "daily-note",
  "version": "1.0.0",
  "description": "把零散记录整理成结构化日报",
  "path": "skills/daily-note",
  "sha256": "<整目录哈希,按下方命令生成>",
  "category": "productivity",
  "author": "your-name",
  "tags": ["writing"]
}
```

- 必填 `name`/`version`/`path`/`sha256`/`category`;`description`/`author`/`tags` 建议填;`repo`/`ref` 仅跨仓 skill 用(缺省=本索引仓)。
- `path` 必须以 `skills/` 开头。
- `category` 取封闭词表 `channels/automation/devtools/knowledge/runners/productivity`,且须与 SKILL.md frontmatter 一致(单一真源对账见上)。

**sha256 = 整目录确定性哈希**,与主仓 `skillstore.dirHash` 同口径:

1. 收集目录内全部普通文件的**相对路径**(相对 `skills/<name>/`,`/` 分隔);
2. 相对路径按默认字节序排序;
3. 依次对每组 `relPath + "\0" + 文件字节 + "\0"` 做 sha256 更新;
4. 取 hex 输出。

可照做的生成命令(零依赖 Node ≥ 20.11,在仓根执行;输出即填进 `skills.json` 的 `sha256`):

```bash
node -e '
const { createHash } = require("node:crypto");
const { readFileSync, readdirSync } = require("node:fs");
const { join } = require("node:path");
const dir = process.argv[1];
const rels = [];
const walk = (rel) => {
  for (const e of readdirSync(join(dir, rel), { withFileTypes: true })) {
    const r = rel ? rel + "/" + e.name : e.name;
    if (e.isDirectory()) walk(r);
    else if (e.isFile()) rels.push(r);
  }
};
walk("");
const h = createHash("sha256");
for (const rel of rels.sort()) {
  h.update(rel); h.update("\0");
  h.update(readFileSync(join(dir, rel))); h.update("\0");
}
console.log(h.digest("hex"));
' skills/<name>
```

skill 内容有任何改动(包括改一个字)都必须重算哈希并更新索引——`validate.mjs` 与安装器都按哈希拒不匹配。

## 5. 提交流程

1. **先议后做,或直接 PR**:新 skill 先开 [新 Skill 提案](./.github/ISSUE_TEMPLATE/new-skill.yml) issue 贴场景/输入/输出草案;小而明确的修正可直接 PR。
2. 建 `skills/<name>/SKILL.md`(+可选静态资源),过一遍[安全红线](#3-安全红线)。
3. 用[上方命令](#4-索引与哈希)生成 sha256,在 [skills.json](./skills.json) 登记条目(`name`/`version`/`description`/`path`/`sha256`/`category`/`author`/`tags`)。
4. 本地跑 `node tools/validate.mjs`,必须全绿(零依赖;CI 同款,Node 24)。
5. 同步 [README.md](./README.md)/[README.zh-CN.md](./README.zh-CN.md) 的技能目录表。
6. 用 [PR 模板](./.github/PULL_REQUEST_TEMPLATE.md) 开 PR 并关联 issue;CI 绿后进入审核。

## 6. 审核标准

| 维度 | 通过线 |
| --- | --- |
| 内容质量 | 步骤可照做、示例可跑、零臆造数字与命令 |
| 触发清晰度 | 适用场景与「何时不用」明确,`description` 能让 agent 判断该不该调用 |
| 可复用性 | 跨项目可用,不绑私有上下文/内部系统/特定仓库结构 |
| 安全面 | [红线](#3-安全红线)逐条自查干净,机器兜底漏网项(符号链接/内网地址/脚本)为零 |
| 去重 | 与在册 skill 不重复;相近场景优先扩写既有 skill 而非新开 |
| 验证说明 | `validate.mjs` 全绿、sha256 已重算、PR 写清验证命令与关键输出 |

## 附:新建 Skill 完整示例

以 `daily-note` 为例,在仓根照做:

```bash
# 1) 建目录与主文件(front matter 三字段 + 四要素)
mkdir -p skills/daily-note
cat > skills/daily-note/SKILL.md <<'EOF'
---
name: daily-note
category: productivity
description: 把零散记录整理成结构化日报(事实优先,零臆造)
---

# 日报整理

**适用场景**:当天工单/记录有变动、要归拢成一页日报时;一次性问答不适用。

**输入**:当日 `cospi ls` 工单清单、`cospi usage` 台账、人工补充的事实要点(缺哪项写「待补」)。

1. 运行 `cospi ls` 取当日工单状态,运行 `cospi usage` 取当日用量;
2. 按「已完成 / 进行中 / 明日计划」三段归拢,每条只写已发生事实,不臆造数字;
3. 进行中条目写明下一步动作与责任人;数据缺口显式标注「待补」,不编。

**输出格式**(Markdown):

| 段 | 条目 | 依据 |
| --- | --- | --- |
| 已完成 | … | ticket id |
| 进行中 | … | 下一步 + 责任人 |
| 明日计划 | … | — |
EOF

# 2) 生成整目录 sha256(输出填进 skills.json 的 sha256 字段)
node -e '
const { createHash } = require("node:crypto");
const { readFileSync, readdirSync } = require("node:fs");
const { join } = require("node:path");
const dir = process.argv[1];
const rels = [];
const walk = (rel) => {
  for (const e of readdirSync(join(dir, rel), { withFileTypes: true })) {
    const r = rel ? rel + "/" + e.name : e.name;
    if (e.isDirectory()) walk(r);
    else if (e.isFile()) rels.push(r);
  }
};
walk("");
const h = createHash("sha256");
for (const rel of rels.sort()) {
  h.update(rel); h.update("\0");
  h.update(readFileSync(join(dir, rel))); h.update("\0");
}
console.log(h.digest("hex"));
' skills/daily-note

# 3) 在 skills.json 登记条目(name/version/description/path/sha256/category/author/tags)

# 4) 校验全绿
node tools/validate.mjs

# 5) 同步 README.md / README.zh-CN.md 技能目录表,开 PR
```

走完这五步即可提交;PR 描述里贴上第 2、4 步的输出。
