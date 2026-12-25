# JXZNE AI

JXZNE AI（<https://jxzne.com>）是一个静态文档站，内容包括多模型 API 的接入说明、常见错误排查、价格与模型参考，以及 Ofox API 的调用核验记录。仓库是纯静态页面，由 GitHub Pages 发布到 `jxzne.com`，没有后端、用户系统或自有的 API 服务。

API 接口由 Ofox 提供，不是 `jxzne.com` 托管的服务。本站只整理接入方法和核验记录。

## 页面

- 首页：<https://jxzne.com/> 与 <https://jxzne.com/en/>
- 开发者接入（Python / Node / curl、价格比较）：<https://jxzne.com/developers.html> 与 <https://jxzne.com/en/developers.html>
- 配置教程：<https://jxzne.com/guides.html> 与 <https://jxzne.com/en/guides.html>
- OpenAI 兼容 Base URL（Open WebUI、Continue、LibreChat、Cline、LiteLLM）：<https://jxzne.com/openai-compatible-base-url.html> 与 <https://jxzne.com/en/openai-compatible-base-url.html>
- 常见错误：<https://jxzne.com/openai-api-errors.html>
- 调用核验记录：<https://jxzne.com/validation.html> 与 <https://jxzne.com/case-study.html>

## 联盟链接说明

本站部分指向 Ofox 的链接是联盟 / 推荐链接。通过这些链接注册或消费，本站可能获得佣金。这不改变 Ofox 的价格，也不表示本站是 Ofox 的官方网站。页面顶部有推广说明。

## Ofox 接口与调用核验

2026-12-25 的付费调用实际请求的是 `https://api.ofox.ai`：

- Responses：`POST https://api.ofox.ai/v1/responses`，模型 `openai/gpt-5-nano`。第一次请求 `max_output_tokens` 为 16，返回 HTTP 200，但状态是 incomplete（输出额度被推理占用，没有文本）。把 `max_output_tokens` 提高到 512 后重试，文本请求和 ping 工具调用都完成，总耗时分别为 2453 ms 和 2726 ms（2026-12-25 00:57:59 和 00:58:02 JST）。
- Anthropic Messages：`POST https://api.ofox.ai/anthropic/v1/messages`，模型 `anthropic/claude-haiku-5.5`。文本请求和 ping 工具调用返回 HTTP 200，总耗时分别为 3412 ms 和 3998 ms（2026-12-25 00:57:45 和 00:57:48 JST）。
- LiteLLM：2026-12-25 19:39:48 JST，用 LiteLLM 1.83.9 的 `litellm.completion` 向 `https://api.ofox.ai/v1` 发送一次 Chat Completions 请求，模型参数 `openai/qwen/qwen-flash`，`max_tokens` 16。返回模型 `qwen/qwen-flash`，内容 `OK`，`finish_reason` 为 `stop`，用量 15 个输入 token、1 个输出 token，总耗时 1901 ms。

以上都是单次低负载检查，不是 SLA。

Open WebUI、Continue、LibreChat 和 Cline 的配置片段按各自官方文档整理，这些客户端本身没有单独运行。Codex CLI 和 Claude Code 客户端也没有启动。

`ofox-smoke-status.json` 记录 2026-11-26 的协议检查：Chat Completions（`POST https://api.ofox.ai/v1/chat/completions`）、Responses 和 Anthropic Messages 为 `passed`；其中 Codex CLI 与 Claude Code 仍为 `unverified`。`scripts/ofox-smoke.py` 在环境变量 `OFOX_API_KEY` 非空时运行这些协议检查，不启动任何客户端。不要把密钥写进命令参数或提交到仓库：

```bash
read -rs OFOX_API_KEY
export OFOX_API_KEY
python3 scripts/ofox-smoke.py
```

`scripts/fetch_ofox_public_prices.py` 不使用密钥，只在 `https://api.ofox.ai/v1/models` 返回 200 和可用的按 token 单价时改写 `ofox-public-prices.json`。没有单价的模型放进 `missing`，不会补一个数字。

## 本地预览

在仓库根目录启动静态服务：

```bash
python3 -m http.server 8765
```

- <http://127.0.0.1:8765/>
- <http://127.0.0.1:8765/en/>
- <http://127.0.0.1:8765/en/developers.html>
- <http://127.0.0.1:8765/en/guides.html>

浏览器语言是英文、且没有把本站语言存成中文时，首页会进入 `/en/`。中文入口是 <http://127.0.0.1:8765/?lang=zh>。

## 发布

站点通过 GitHub Pages 从 `main` 分支根目录发布，自定义域名 `jxzne.com` 由 `CNAME` 文件指定。
