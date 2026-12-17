---
name: pr-description
category: devtools
description: 按 diff+验收生成 PR/MR 描述:变更摘要/验证命令/风险/回滚,与 git-mr 五段式对齐
---

# PR/MR 描述

适用:对着分支 diff 与真实验收结果出 PR/MR 描述;输入:diff(`git diff <base>...HEAD`)、验收命令与输出、关联 ticket id。

1. 五段式(与 git-mr 变更单描述同构):①需求来源(ticket id/发起人/渠道);②变更摘要;③自动验收结果;④风险与回滚;⑤互审意见(如有);
2. 变更摘要按文件组归纳动机与做法,不逐行复述 diff,关键处挂 文件:行;
3. 验收只写真实跑过的命令+结果(`npx tsc --noEmit`、相关 `tools/*-test.mjs`),给通过率(如 12/12);没跑的不写;
4. 风险一句话(最坏会坏什么)+ 回滚命令 `git revert <sha>`(一票一提交,单条可回滚);互审意见引 reviewOf 票 id,写的人不审自己;
5. 负向自查:无真实凭据/用户目录绝对路径/调试残留;占位符显式标注。

输出:Markdown 五段(## 需求来源 / ## 变更摘要 / ## 自动验收结果 / ## 风险与回滚 / ## 互审意见),可直接粘贴。
