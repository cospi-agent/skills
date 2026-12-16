# DESIGN.md —— cospi 官方 Skill 商店设计契约

> 对应主仓 [docs/DESIGN.md](https://github.com/cospi-agent/cospi/blob/main/docs/DESIGN.md)（§51 Skill 商店与 Starter Kits 联动），说明 `cospi-agent/skills` 的分发模型与安全保证。

## 1. 为什么独立建仓且只放指示文档

- **Skill 是上下文指示，不是可执行代码**：可执行逻辑属于 daemon 插件（`cospi-agent/marketplace`）或 L2 固化函数（`functions/`）；Skill 只描述工作方法、检查清单与输出约定，降低攻击面。
- **只读来源 + 独占落盘**：用户通过 `npx @cospi/cli skill install <name>` 安装后落盘至工程 `skills/<name>/` 并在 `config/skills.lock.json` 记录版本与哈希；本地改写与自进化仅作用于用户工程副本，不反向污染商店源。

## 2. 完整性与安全硬闸

1. **整目录 SHA-256 绑定**：`tools/validate.mjs` 与主仓 `skillstore.dirHash` 使用完全一致的规范化哈希算法；缺失哈希或哈希不匹配时安装器 fail-closed 拒绝落盘。
2. **敏感文件与明文密钥拦截**：CI 扫描拒绝 `.env`、`*.secret`、`*.pem`、`cospi.db*` 及常见密钥/私钥特征；所有凭据引用必须写成 `env:VAR`。
3. **无网络/无执行面**：仓库校验零第三方依赖，Node 原生直跑；安装阶段只做只读文件拷贝与校验。

## 3. 与 Starter Kits 联动

主仓 `cospi create --template personal|team` 通过 `skillChoices` 从本仓按名预选推荐技能（`--skills none` 可跳过），详见 `docs/starter-kits-skill-choices.md`。
