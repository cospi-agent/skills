---
name: release-checklist
category: devtools
description: 发布前清单:类型/测试/密钥扫描/依赖审计/stage-builtin --check/变更日志/回滚方案
---

# 发布前清单

适用:一次发布/版本收口前逐项过闸;输入:变更范围(git log/diff)、目标版本号。全绿才发,任一红=不发。

1. 类型与测试:`npx tsc --noEmit` 绿;相关 `tools/*-test.mjs` 全绿,新增测试已登记 ci.yml;
2. 密钥扫描:gitleaks 检出必须 0 条(本地 `gitleaks detect --source . --no-git`;基线豁免见 `.gitleaks.toml`);
3. 依赖审计:`pnpm audit --prod --audit-level=high --registry https://registry.npmjs.org`(显式官方 registry,镜像源无 audit 端点);
4. 内置面同步:改了 plugins/ 或模板时 `node tools/stage-builtin.mjs && node tools/stage-builtin.mjs --check` 绿;
5. 运行面:`cospi audit`(grant-audit 无 problem)、`cospi hooks doctor`(无悬空订阅)、`cospi doctor`(逐行报告无红);
6. 变更日志:按用户可见口径写(命令/行为/模板变化),不写实现细节;回滚方案:`git revert <sha>` 单条可回滚,写明回滚命令与影响面。

输出:勾选清单(每项:命令+结果)+ 变更日志条目 + 回滚命令。逐项见 checklist.md。
