# 发布前自检清单

- [ ] `npx tsc --noEmit` 绿
- [ ] 相关 `tools/*-test.mjs` 全绿(新增测试已登记 ci.yml)
- [ ] gitleaks 检出 0 条(`gitleaks detect --source . --no-git`)
- [ ] `pnpm audit --prod --audit-level=high` 无 high 及以上
- [ ] 改了 plugins/ 或模板:`node tools/stage-builtin.mjs --check` 绿
- [ ] `cospi audit` / `cospi hooks doctor` / `cospi doctor` 无红
- [ ] 变更日志只写用户可见变化
- [ ] 回滚命令(`git revert <sha>`)与影响面已写明
