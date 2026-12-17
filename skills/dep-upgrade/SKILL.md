---
name: dep-upgrade
category: devtools
description: 依赖升级:风险评估/变更点/测试策略/分步计划
---

# 依赖升级

适用:升级第三方依赖前的评估与执行计划;输入:依赖名、当前版本→目标版本、changelog/release notes、锁文件 diff。

1. 风险评估:semver 跳幅(major 默认按破坏性处理)、changelog 里的移除/行为变化/引擎要求、传递依赖波及面(锁文件 diff 连带动了谁);
2. 变更点清单:逐条列 API 移除/行为变化/配置变化,映射到本仓调用点(grep 引用处,给文件:行);无调用点的破坏性变更也列,标注"无调用点";
3. 测试策略:升级前后跑同一组对照(`npx tsc --noEmit` + 相关 `tools/*-test.mjs`),差异即回归信号;关键路径手动冒烟;安全动机的升级加 `pnpm audit --prod --audit-level=high --registry https://registry.npmjs.org` 前后对比;
4. 分步计划:能拆则拆(先修 deprecation 再升、大跨版先落中间版),每步独立提交、独立可回滚(`git revert <sha>`);不可拆的大升级写明原因与整体回滚点。

输出:升级计划四段——风险等级+依据 / 变更点清单(含调用点)/ 测试对照结果 / 分步计划(每步+回滚点)。
