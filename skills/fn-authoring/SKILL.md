---
name: fn-authoring
category: devtools
description: 把已验证脚本沉淀为 functions/ 固化函数:最小 allowHosts、超时/制品预算、密钥红线、deploy/invoke 验证
---

# 固化函数沉淀

适用:一段已跑通的脚本要固化成可复用函数资产交 cospi 管理;输入:脚本本体、入参形状(JSON)、外呼依赖清单。

1. 建 `functions/<名>/`(扁平小写名):`function.json` 声明 name(与目录一致)、version、runtime、entry(目录内相对路径,禁 `..`/绝对路径/软链),可选 description、inputSchema、triggers({cron|event});入口文件=**async 函数体**形制(平台中立 Runner 执行约定:代码在 `async () => {…}` 体内执行,`caps` 在作用域内,入参取 `caps.args`,可 `return` 结果),**不写** `module.exports`/`export default`;
2. allowHosts 最小化:只列必须的 `host` 或 `host:port`(不含 scheme/路径),默认省略=零外呼;能不外呼就不列;
3. 密钥红线:清单与入口代码都不许出现明文密钥——配置写 `env:KEY` 引用,值用 `cospi env set <KEY> <value>` 注入(宿主代办,永不进沙箱);`.env`/`*.pem` 等敏感文件与符号链接不入目录;
4. 预算照实测定:timeoutMs 给实测 p95×2(1..600000),maxArtifactBytes 只给够用(1..8MB,UTF-8 字节口径,入口代码与目录内每个文件都受限);
5. 验证三步:`cospi fn list` 见条目且无违规 → `cospi fn run <名> --args '<json>'` 冒烟 → `cospi fn deploy <名> [--runner r]` 后 `cospi fn invoke <名> --args '<json>'` 验证部署版;失败回退 `cospi fn remove <名> [--runner r]`;
6. 随函数提交沉淀记录:用途、入参示例、预算取值依据、验证命令与结果。

输出:`functions/<名>/` 目录(function.json + 入口文件)+ 验证记录(命令/结果/预算依据)。
