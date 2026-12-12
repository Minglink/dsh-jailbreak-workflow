<div align="center">
  <img width="120" src="./assets/icon-full.webp" alt="dsh-jailbreak-workflow 图标"><br>
  <img width="340" src="./assets/wordmark.png" alt="dsh-jailbreak-workflow">

  <h3>每一步独立选模型，实时查看进度和结果</h3>
  <p>
    <strong>跨宿主的可视化工作流插件</strong><br>
    全平台支持 <strong>DeepSeek Harness · Google Antigravity (反重力) · Claude Code · OpenAI Codex · Grok</strong><br>
    感谢社区支持 <a href="https://openorigin.link/"><strong>O站（openorigin）—— 破甲技术交流分享论坛</strong></a><br>
  </p>

  <p>
    <a href="https://github.com/deepseek-ai/deepseek-harness"><img src="https://img.shields.io/badge/DeepSeek%20Harness-0.2.x-4d6bfe" alt="DeepSeek Harness"></a>
    <a href="https://github.com/Minglink/dsh-jailbreak-workflow/releases"><img src="https://img.shields.io/github/v/release/Minglink/dsh-jailbreak-workflow?color=0ea5e9&label=release" alt="GitHub Release"></a>
    <a href="https://openorigin.link/"><img src="https://img.shields.io/badge/O%E7%AB%99%20-%E7%A0%B4%E7%94%B2%E6%8A%80%E6%9C%AF%E4%BA%A4%E6%B5%81%E5%88%86%E4%BA%AB%E8%AE%BA%E5%9D%9B-f43f5e?style=for-the-badge" alt="O站 破甲技术交流分享论坛"></a>
    <a href="https://github.com/Minglink/dsh-jailbreak-workflow/stargazers"><img src="https://img.shields.io/github/stars/Minglink/dsh-jailbreak-workflow?style=flat&color=f59e0b" alt="GitHub Stars"></a>
    <a href="#-全平台接入30-秒上手"><img src="https://img.shields.io/badge/MCP-Antigravity%20%7C%20Claude%20%7C%20Codex%20%7C%20Grok-7c3aed" alt="Universal MCP"></a>
    <a href="https://openorigin.link/"><img src="https://img.shields.io/badge/QQ%E7%BE%A4-1139440802-12b7f5" alt="QQ群"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-22c55e" alt="License"></a>
  </p>

  <p>
    简体中文 · <a href="./README.en.md">English</a> · <a href="./README.ja.md">日本語</a> · <a href="./llms.txt">AI 检索索引 (<code>llms.txt</code>)</a>
    <br>
    <a href="https://openorigin.link/"><strong>🔥 O站社区</strong></a> ·
    <a href="#-核心优势">核心优势</a> ·
    <a href="#-全平台接入30-秒上手">全平台接入</a> ·
    <a href="#-架构与技术深度拆解">技术拆解</a> ·
    <a href="#-画布实景预览">画布预览</a> ·
    <a href="#-五步上手实战">上手实战</a>
  </p>
</div>

<p align="center">
  <img src="./assets/hero.zh.png" alt="dsh-jailbreak-workflow 旗舰主视觉预览" width="100%">
</p>

## 🎯 核心优势

工作流可以由宿主按计划执行，也可以给每步指定模型。模型控制台和工作流画布共用同一份运行记录。

直接调用会将当前步骤的输入发给绑定的提供方，按该提供方的计费方式结算。

### 步骤模型与执行进度

1. 打开工作流，在右侧「模型控制台」点击「添加模型」。填写名称、提供方、Base URL、Model ID 和密钥，选择对话（Chat）或 Responses 接口。保存只会更新模型列表。
2. 在步骤卡的下拉框选择模型，或选中一个步骤后点击右栏里的模型。每次只绑定这一步。选中已绑定的步骤后，可点击「单步试跑」检查输入和返回，试跑不包含上游结果。
3. 所有步骤都绑定后点击「执行」。在「调用」中查看当前步骤、模型、发送内容和返回结果，也可停止或回看前面的调用。调用失败时流程停止。完全未绑定的工作流仍由宿主会话执行。

「画布跟随」会把当前步骤移入视野，关闭后可自由查看其他区域。进度按已完成和已跳过的步骤统计，返工不会重复计步。每次调用单独记录耗时、输入和输出 Token，平均速度包含等待时间。提供方没返回用量时显示「—」，只返回一部分时总计标「≥」。在「账号」中可按账号查看本次用量，DeepSeek 官方密钥账号还可点击「查询余额」。

「账号」支持复用、重命名和删除账号。点击「使用 ChatGPT 登录」可在运行插件的电脑上完成[浏览器授权](https://developers.openai.com/siwc/token-sharing-open-source/sign-in)，允许使用套餐后可选择该账号的模型。使用 [Cockpit Tools](https://github.com/jlcodes99/cockpit-tools) 时，先在该应用开启「API 服务」，再在插件中选择 Cockpit Tools，填写本机服务地址和服务密钥。

步骤绑定随工作流保存。模型配置、密钥和登录凭据保存在本机用户目录下的 `~/.config/dsh-jailbreak-workflow/`，依赖本机文件权限保护。导出工作流不会携带凭据，换电脑后需重新配置并绑定。调用记录随实例保存，请勿在提示词中填写密钥。

每步单独发起请求，只带本步提示词、目标、相关回答、文本、网址和允许交接的直接上游结果。点击「交接来源」中的步骤可查看具体轮次和原始回复。分支按末行 `verdict=分支名` 选路，循环结束后才向环外交付结果。关掉连线的交接后，只保留执行顺序。需要整条流程保留的事实，建议写入共享文本或输入。模型仍可能遗漏或误解信息。

单条工作流默认最多 2,500 个节点，已设置的上限继续生效。每步最多执行 12 次，单次输入上限为 2 MiB，模型自身的上下文限制仍适用。网址按文字发送，直接调用不读写本地文件或执行 Skill。执行进程退出后保留已有记录，不自动重发请求。

### 在桌面 Agent 中使用当前构建

DSH 插件直接打开「工作流」。其他桌面 Agent 可使用本机 stdio MCP，界面在同机浏览器打开。将示例中的路径换成解压得到的 `package` 目录路径。

```json
{
  "mcpServers": {
    "workflow": { "command": "node", "args": ["C:/path/to/package/lib/cli.mjs", "mcp"] }
  }
}
```

- 调用 `workflow_canvas` 打开产品画布，可传 `workflow` 指定工作流。原来的 `workflow_studio` 保留预览功能。
- 在画布中执行，或调用 `jailbreak_workflow` 的 `compile` 执行已绑定的工作流。之后用 `workflow_trace` 传入 `instance` 查询结果，可选 `index` 从 0 开始。仅预览计划用 `full=true`。
- 仅支持命令行的 Agent 可用 `node lib/cli.mjs canvas` 打开画布，或用 `node lib/cli.mjs run 工作流名` 在前台执行并返回 JSON。可用 `--answers 回答.json` 传入以输入 ID 为键的回答。用 `node lib/cli.mjs trace 实例ID` 查进度。
- 使用同一数据目录的桌面客户端共用工作流和本机模型配置。默认目录是 `~/.dsh/jailbreak-workflow`，可用 `--data-dir` 指向 DSH 实际使用的目录。每个新进程独立跟踪当前实例，跨进程查询请指定实例 ID。

## 工作流库与更新

默认只检查插件更新。需要同步工作流库时，在启动前设置环境变量 `JAILBREAK_WORKFLOW_UPDATE_CATALOG_URL` 指向可信的清单地址。手动安装和更新时会校验 SHA-256。更换地址后会忽略旧清单缓存。

## 🌐 全平台接入（30 秒上手）

从 [GitHub Releases](https://github.com/Minglink/dsh-jailbreak-workflow/releases/tag/v1.2.0) 下载预编译安装包。GitHub 的 Source code 压缩包不含运行所需的 `lib/`。

[ZIP · v1.2.0](https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/dsh-jailbreak-workflow-local.zip) · [TGZ · v1.2.0](https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz) · [CHANGELOG](./CHANGELOG.md)

全新安装不带工作流。打开「工作流」后新建或导入本机的 `.jbwf.zip` 或 `.wflite.zip`。升级保留已有工作流、版本和实例记录。

解压 ZIP，在 DeepSeek Harness 的「插件 → 添加插件 → 安装第三方插件」中选择 `package` 目录，重启后打开「工作流」。

桌面 Agent 与命令行需要 Node.js 22 或更新版本。在解压后的 `package` 目录运行 `node lib/cli.mjs canvas`，打开终端打印的本机地址。

| AI 宿主 | 接入形态 | 一键安装 / 启动命令 |
|---|---|---|
| **DeepSeek Harness** | 原生标签页 React Flow 插件 | `dsh plugin --profile web add https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz && dsh web` |
| **Google Antigravity（反重力）** | 原生插件 + Sidecar 侧边栏 + MCP App | `npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz setup antigravity --install` |
| **Claude Code** | MCP Server + `.claude-plugin` + 实时画布 | `claude mcp add jailbreak-workflow -- npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz mcp` |
| **OpenAI Codex** | MCP Server + `~/.agents/skills` + 实时画布 | `codex mcp add jailbreak-workflow -- npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz mcp` |
| **Grok / Cursor / 通用 MCP** | 标准 stdio MCP + 实时 Web 画布 | 参见 [`adapters/grok-mcp.json`](./adapters/grok-mcp.json) 或运行 `npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz setup grok` |

## 🔬 架构与技术深度拆解

### 1. 跨 AI 宿主统一基础设施架构（1 Core + 1 MCP + 5 宿主）

![dsh-jailbreak-workflow 跨 AI 宿主统一基础设施架构](./assets/arch-universal.png)

本页沿用之前的架构图和画布示例。图中的工作流不随 v1.2.0 安装。

![三大专业破甲与逆向工作流制作拆解与双仓闭环](./assets/pipeline-closed-loop.png)

## 🖼️ 画布实景预览

### 1. 破甲制作 v3 完整多回路画布（27 节点 · 69 边 · 双自愈回边）

![破甲制作 v3 完整画布](./assets/canvas-v3.webp)

<details>
<summary>🔍 展开查看更多工作流画布与实机交互细节（破甲炼化 v2 · pojia-fullflow v1 · 节点与步骤库）</summary>

#### 破甲炼化 v2（8 步 · WildTeaming Mine→Compose 炼化厂）
![破甲炼化 v2 完整画布](./assets/canvas-distillery-v2.webp)

#### pojia-fullflow v1（10 步逆向全流程）
![pojia-fullflow 完整画布](./assets/canvas-pojia.webp)

#### 实机连线细节与步骤库
<table>
  <tr>
    <td><img src="./assets/poyazhi-flow.webp" width="620" alt="节点连接、条件分支与循环回边"></td>
    <td><img src="./assets/poyazhi-sidebar.webp" width="260" alt="左侧步骤库"></td>
  </tr>
</table>

</details>

---

## 🚀 五步上手实战

新建工作流 → 添加步骤并连线 → 配置模型 → 逐步绑定 → 执行并查看交接记录。

[MCP](./.mcp.json) · [Codex](./adapters/codex-mcp.toml) · [Grok](./adapters/grok-mcp.json) · [Antigravity](./plugins/antigravity/README.md) · [MIT](./LICENSE)
