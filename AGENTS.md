# AGENTS.md —— cospi-agent/skills 开发契约

> 本文档面向在 `cospi-agent/skills` 仓库内工作的 coding agent 与人类贡献者。详细投稿说明见 `CONTRIBUTING.md`，Starter Kits 联动清单见 `docs/starter-kits-skill-choices.md`。

## 1. 仓库定位与安全红线

- **定位**：cospi 官方只读 Skill 商店（对应主仓 #59/#66），通过 `npx @cospi/cli skill market|inspect|install|update|remove|list` 分发。
- **纯指示文档，绝不执行脚本**：每个 skill 目录位于 `skills/<name>/`，核心入口为 `SKILL.md`；禁止在 skill 中夹带可执行脚本，也不得携带 `.env`、`*.secret`、`*.pem`、`cospi.db*` 等敏感文件或明文密钥（`ghp_*`、`sk-*`、私钥块、非 `env:` 内联凭据）。
- **命名约束**：skill 名必须扁平合法（`/^[a-z0-9][a-z0-9._-]{0,63}$/i`），`skills.json` 中的 `path` 必须以 `skills/` 开头。

## 2. 索引与整目录哈希（`tools/validate.mjs`）

- `skills.json` 记录每个 skill 的 `name`、`path` 与整目录 `sha256`（与主仓 `skillstore.dirHash` 同口径：相对路径按字节序排序，`rel + \0 + content + \0`）。
- 任何对 `skills/<name>/` 下文件的增删改，都必须同步重算并更新 `skills.json` 对应条目的 `sha256`，否则安装器会 fail-closed 拒装。
- 增删推荐技能时，同步核对 `docs/starter-kits-skill-choices.md` 与主仓 Starter Kits 的 `skillChoices`。

## 3. 提交前必跑验收

```bash
node tools/validate.mjs
```

零依赖直接运行，必须输出 `validate: skills.json 与 skill 目录一致 ✓` 后方可提交。
