# cospi 官方技能仓（Skill Store）

`cospi skill` 的官方市场索引仓（issue#59）：根目录 `skills.json` 是索引，每个 skill 一个 `skills/<name>/` 子目录（**只有 `SKILL.md` 等指示文件，不放脚本**——skill 只落盘、由 Agent 按指示使用，绝不执行）。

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

自定义拉取面：`COSPI_SKILLS_URL=<skills.json URL>`（本地静态服务/镜像）。

## 索引契约

`skills.json`：`skills[]` 条目 `{ name, version, description, path, sha256, author?, tags?, repo?, ref? }`。

- `sha256` = **整目录确定性哈希**（按相对路径排序，`relPath + \0 + fileBytes + \0` 依次 hash），不匹配拒装；
- `path` 指向仓内目录（`skills/<name>`）；`repo`/`ref` 可选（缺省按索引 URL 反推 GitHub 仓）；
- 四道安全硬闸（敏感文件/明文密钥/越权穿越/原子落盘）与 cospi 模板面同口径，**绝不含明文凭据**。

## 校验

```bash
node tools/validate.mjs   # 索引 ↔ 目录哈希/安全面(零依赖,CI 必跑)
```

新增 skill 请开 PR：`SKILL.md` 只写指示与自检清单，frontmatter 含 `name`/`description`；合入前重新生成 `skills.json` 的 `sha256` 并保证 `validate.mjs` 绿。
