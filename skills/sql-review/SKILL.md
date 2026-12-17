---
name: sql-review
category: devtools
description: SQL 迁移评审:迁移安全/索引命中/锁表/回滚/幂等清单
---

# SQL 迁移评审

适用:审查建表/改表/索引/数据迁移 SQL;输入:迁移 SQL、表规模量级、线上写入情况(高峰时段)。

1. 迁移安全性:大表加列走 nullable/带默认值(免全表重写);不直接改列类型(新列+回填+切读写);DDL 与 DML 分开评审;数据回填分批;
2. 索引命中:新查询的 WHERE/JOIN/ORDER BY 列有索引支撑(写明预期命中);避开低区分度前导列;不建冗余索引(写放大);删索引先确认无查询依赖;
3. 锁表:DDL 锁窗口按表规模估(在线 DDL/影子表优先);长事务不持 DDL 锁;高峰禁大 DDL;
4. 回滚:每条 DDL 有 down 语句,或显式标注"不可逆+原因+补偿";回滚不丢数据、可单条 revert;
5. 幂等:迁移可重跑(IF NOT EXISTS/存在性检查/条件 DDL),半途失败可续跑不重复写。

输出:五项清单逐条 ✅/⚠️/❌ + SQL 行号 + 改法;结论分 must-fix / should-fix。逐项见 checklist.md。
