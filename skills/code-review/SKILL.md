---
name: code-review
category: devtools
description: 代码评审清单:正确性→边界→安全→可维护,结论按严重度分级
---

# 代码评审

1. 顺序:正确性(含并发/异常路径)→ 边界(空/超长/乱序)→ 安全(凭据/注入/越权)→ 可维护;
2. 每条意见给文件:行与改法;不改代码只提评审;
3. 结论分 must-fix / should-fix / nit;有争议的挂 issue 讨论。
