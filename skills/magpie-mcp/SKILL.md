---
name: magpie-mcp
category: devtools
description: 用 magpie 接 MCP 的引导(cospi 不自建 MCP 商店)
---

# magpie 接 MCP

1. 安装 magpie,打开 Library→MCP;
2. 粘贴工程 `config/mcp.json` 的 `mcpServers` 片段(args 已指 dist/main.js,需先 `<pm> install`);
3. env 填 `COSPI_TOKEN`(见 `daemon.secret`)与 `COSPI_MCP_USER=<你>`;
4. 验证四工具:`wiki_search` / `submit_task` / `task_status` / `usage_query`;
5. 排查见 docs/integration.md §2。
