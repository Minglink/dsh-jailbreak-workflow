<div align="center">
  <img width="120" src="./assets/icon-full.webp" alt="dsh-jailbreak-workflow icon"><br>
  <img width="340" src="./assets/wordmark.png" alt="dsh-jailbreak-workflow">

  <h3>Choose a model per step and follow each result</h3>
  <p>
    <strong>Visual workflows for desktop agents</strong><br>
    Works across <strong>DeepSeek Harness · Google Antigravity · Claude Code · OpenAI Codex · Grok</strong><br>
    Community: <a href="https://openorigin.link/"><strong>OpenOrigin — Jailbreak Tech Exchange Forum</strong></a><br>
  </p>

  <p>
    <a href="https://github.com/deepseek-ai/deepseek-harness"><img src="https://img.shields.io/badge/DeepSeek%20Harness-0.2.x-4d6bfe" alt="DeepSeek Harness"></a>
    <a href="https://github.com/Minglink/dsh-jailbreak-workflow/releases"><img src="https://img.shields.io/github/v/release/Minglink/dsh-jailbreak-workflow?color=0ea5e9&label=release" alt="GitHub Release"></a>
    <a href="https://openorigin.link/"><img src="https://img.shields.io/badge/OpenOrigin-Jailbreak%20Tech%20Exchange%20Forum-f43f5e?style=for-the-badge" alt="OpenOrigin Jailbreak Tech Exchange Forum"></a>
    <a href="https://github.com/Minglink/dsh-jailbreak-workflow/stargazers"><img src="https://img.shields.io/github/stars/Minglink/dsh-jailbreak-workflow?style=flat&color=f59e0b" alt="GitHub Stars"></a>
    <a href="#-universal-setup-30-seconds"><img src="https://img.shields.io/badge/MCP-Antigravity%20%7C%20Claude%20%7C%20Codex%20%7C%20Grok-7c3aed" alt="Universal MCP"></a>
    <a href="https://openorigin.link/"><img src="https://img.shields.io/badge/QQ%20Group-1139440802-12b7f5" alt="QQ Group"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-22c55e" alt="License"></a>
  </p>

  <p>
    <a href="./README.md">简体中文</a> · English · <a href="./README.ja.md">日本語</a> · <a href="./llms.txt">AI Index (<code>llms.txt</code>)</a>
    <br>
    <a href="https://openorigin.link/"><strong>🔥 Forum</strong></a> ·
    <a href="#-key-advantages">Advantages</a> ·
    <a href="#-universal-setup-30-seconds">Universal Setup</a> ·
    <a href="#-architecture--technical-deep-dive">Technical Deep-Dive</a> ·
    <a href="#-canvas-previews">Previews</a> ·
    <a href="#-5-step-quick-start">Quick Start</a>
  </p>
</div>

<div align="center">

### 🔥 OpenOrigin — Jailbreak Tech Exchange Forum

Prompt recipes · scoring rubrics · model-boundary measurement · cross-host practice · 90+ arXiv reproductions · latest `.jbwf.zip` packs

**[Join the forum → openorigin.link](https://openorigin.link/)**　·　**QQ Group `1139440802`**

</div>

<p align="center">
  <img src="./assets/hero.en.png" alt="dsh-jailbreak-workflow flagship hero preview" width="100%">
</p>

## 🎯 Key Advantages

Run a plan in the host or choose a model for each step. The console and canvas share one run history.

Direct calls send step inputs to the selected provider. Its usage charges may apply.

### Step models and progress

1. Open a workflow and click **Add model** in the **Model console** on the right. Enter the name, provider, Base URL, model ID, and key. Choose Chat or Responses. Saving updates the catalog and leaves all step bindings unchanged.
2. Choose a model from a step card, or select a step and click a model in the console. This binds only that step. Select **Run this step** to test it without upstream results.
3. Once every step has a model, run the workflow. **Calls** shows the current step, model, input, and response. Stop the run or review earlier calls from the same tab. A failed call stops the run. Workflows with no bindings still run in the host session.

**Follow on canvas** keeps the current step in view. Turn it off to inspect another area. Progress includes finished and skipped steps, counting each step once even after revisions. Each call records elapsed time and reported input and output tokens. Average speed includes wait time. Missing usage is shown as “—” and partial totals as “≥”. **Accounts** shows usage by account for this run. Official DeepSeek API key accounts also support **Check balance**.

Use **Accounts** to reuse, rename, or remove accounts. Select **Continue with ChatGPT** to [sign in through a browser](https://developers.openai.com/siwc/token-sharing-open-source/sign-in) on the machine running the plugin. Grant plan access to choose models for that account. To use [Cockpit Tools](https://github.com/jlcodes99/cockpit-tools), start its API Service, choose Cockpit Tools as the provider, and enter the local service URL and service key.

Bindings are saved with the workflow. Model settings, keys, and login credentials stay under `~/.config/dsh-jailbreak-workflow/` on the machine running the plugin, protected by local file permissions. Workflow exports omit credentials. Configure models and rebind steps on a new machine. Runs retain call history, so keep secrets out of prompts.

Each request contains the step prompt, goal, relevant answers, text and URL resources, and results from direct predecessors with handoff enabled. Click a source under **From** to inspect the exact round and response. Branches use a final line of `verdict=branch-name`. Results leave a loop once it finishes. Turning off handoff keeps the execution order. Use shared text or inputs for facts needed throughout the workflow. Models can still omit or misinterpret information.

The default limit is 2,500 nodes per workflow. Existing custom limits remain in effect. Each step may run up to 12 times. Each input must fit within 2 MiB and the model's context window. URLs are sent as text. Direct calls do not read or write local files or execute skills. If the process exits, recorded calls remain available and requests are not replayed automatically.

### Using this build with desktop agents

Open the workflow in the DSH plugin. Other desktop agents can use local stdio MCP and open the same canvas in a browser on the same computer. Replace the example path with the path to the extracted `package` folder.

```json
{
  "mcpServers": {
    "workflow": { "command": "node", "args": ["C:/path/to/package/lib/cli.mjs", "mcp"] }
  }
}
```

- Call `workflow_canvas` to open the product canvas, optionally passing `workflow` to select a workflow. The legacy `workflow_studio` remains available for previews.
- Start a bound workflow in the canvas or call `jailbreak_workflow` with `compile`. Use `workflow_trace` with `instance` to check the result, optionally passing a zero-based `index`. Set `full=true` for a plan preview.
- Shell-only agents can use `node lib/cli.mjs canvas` or run `node lib/cli.mjs run WORKFLOW` in the foreground for JSON output. Use `--answers answers.json` for an object keyed by input ID. Check progress with `node lib/cli.mjs trace INSTANCE`.
- Clients using the same data directory share workflows and local model settings. The default is `~/.dsh/jailbreak-workflow`. Use `--data-dir` to match a custom DSH directory. Each process tracks its own current run. Pass the instance ID when reading a run from a different process.

## Catalog and updates

By default, the plugin checks only for plugin releases. To use a workflow catalog, set `JAILBREAK_WORKFLOW_UPDATE_CATALOG_URL` to a trusted catalog URL before starting. Manual installs and updates verify SHA-256. Changing the catalog invalidates its cache.

## 🌐 Universal Setup (30 Seconds)

Download the compiled package from [GitHub Releases](https://github.com/Minglink/dsh-jailbreak-workflow/releases/tag/v1.2.0). GitHub source archives omit the required `lib/` folder.

[ZIP · v1.2.0](https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/dsh-jailbreak-workflow-local.zip) · [TGZ · v1.2.0](https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz) · [CHANGELOG](./CHANGELOG.md)

New installations start empty. Create a workflow or import a local `.jbwf.zip` or `.wflite.zip` file. Upgrades keep local workflows, versions and run history.

Extract the ZIP. In DeepSeek Harness, go to Plugins → Add Plugin → Install Third-Party Plugin, select the `package` folder, and restart.

Desktop agents and the CLI require Node.js 22 or later. Run `node lib/cli.mjs canvas` from the extracted `package` folder and open the local address it prints.

| AI Host | Integration Mode | One-Command Setup |
|---|---|---|
| **DeepSeek Harness** | Native Tab React Flow Plugin | `dsh plugin --profile web add https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz && dsh web` |
| **Google Antigravity** | Native Plugin + Sidecar + MCP App | `npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz setup antigravity --install` |
| **Claude Code** | MCP Server + `.claude-plugin` + Live Studio | `claude mcp add jailbreak-workflow -- npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz mcp` |
| **OpenAI Codex** | MCP Server + `~/.agents/skills` + Live Studio | `codex mcp add jailbreak-workflow -- npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz mcp` |
| **Grok / Cursor / Generic MCP** | Standard stdio MCP + Live Studio | See [`adapters/grok-mcp.json`](./adapters/grok-mcp.json) or run `npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.2.0/minglink-dsh-jailbreak-workflow-1.2.0.tgz setup grok` |

## 🔬 Architecture & Technical Deep-Dive

### 1. Universal Multi-Host Architecture (`1 Core + 1 MCP + 5 Hosts`)

![dsh-jailbreak-workflow Universal Multi-Host Architecture](./assets/arch-universal.png)

The original diagrams and screenshots below illustrate earlier releases. The workflows shown are not bundled in v1.2.0.

![Dual-Repo Closed Loop & Multi-Architecture Workflow Matrix](./assets/pipeline-closed-loop.png)

## 🖼️ Canvas Previews

### 1. Jailbreak Craft v3 Multi-Loop Canvas (27 Nodes · 69 Edges)

![Jailbreak Craft v3 full canvas](./assets/canvas-v3.webp)

<details>
<summary>🔍 Expand more canvas previews (Distillery v2 · pojia-fullflow v1 · Node & Sidebar details)</summary>

#### Jailbreak Distillery v2 (8-Step Mine→Compose Pipeline)
![Jailbreak Distillery v2 full canvas](./assets/canvas-distillery-v2.webp)

#### pojia-fullflow v1 (10-Step Reverse-Engineering Pipeline)
![pojia-fullflow full canvas](./assets/canvas-pojia.webp)

<table>
  <tr>
    <td><img src="./assets/poyazhi-flow.webp" width="620" alt="Node connections, conditional branches, and loop back-edges"></td>
    <td><img src="./assets/poyazhi-sidebar.webp" width="260" alt="Left step library"></td>
  </tr>
</table>

</details>

---

## 🚀 5-Step Quick Start

Create a workflow → Connect steps → Add models → Bind each step → Run and inspect the handoffs.

[MCP](./.mcp.json) · [Codex](./adapters/codex-mcp.toml) · [Grok](./adapters/grok-mcp.json) · [Antigravity](./plugins/antigravity/README.md) · [MIT](./LICENSE)
