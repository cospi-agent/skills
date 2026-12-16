## 变更说明

<!-- 改了什么、为什么;关联 issue: #N -->

## 类型

- [ ] 新增 skill
- [ ] 更新 skill(注明改动面:文件增删/内容修订,哈希会变)
- [ ] 文档/模板
- [ ] 其他

## 自查清单(全勾才能合)

- [ ] `node tools/validate.mjs` 本地全绿(CI 同款,零依赖)
- [ ] skill 内容有改动时已**重算整目录 sha256** 并同步 `skills.json`(diff 里能看到新哈希)
- [ ] `skills.json` 条目字段齐:`name`/`version`/`path`/`sha256` 必填,且 `name` = 目录名 = SKILL.md front matter 的 `name`
- [ ] `README.md` / `README.zh-CN.md` 技能目录表已同步
- [ ] [安全红线](https://github.com/cospi-agent/skills/blob/main/CONTRIBUTING.md#3-安全红线)干净:无 `.env*`/私钥/`*.secret` 等敏感文件、无明文密钥(配置只写 `env:VAR`)、无路径穿越/符号链接/真实内网地址、无可执行脚本
- [ ] `SKILL.md` 含四要素:适用场景 / 输入 / 步骤 / 输出格式;引用的 cospi 命令与主仓 `main.ts` usage 行一致
- [ ] 与在册 skill 无重复(相近场景是扩写既有 skill,而非新开)

## 验证

<!-- 跑过什么命令、关键输出(validate 全绿、sha256 = …);skill 场景如有可跑示例一并贴出 -->
