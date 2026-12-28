# dsh-guanzhao-mode-ask-ultra

观照模式追问器 **Ultra**：悟V9.0 深照 + 完整七层（三问观照请用 Pro）。

- `guanzhao-ultra`：三问照出一段文本的隐含立场、未言明前提与受益方（「观照一下」触发，仅自然语言）。
- `wu-v9-ultra`：悟V9.0 认知框架（「深照一下」触发，默认短版 ≤300 字；「完整 / 逐层 / 展开全部 / 看全部八层」输出完整七层）。
- 命令：`/shenzhao`（深照，前缀 `full / 完整 / 逐层 / 展开全部` 转完整）。
- 按钮：web 界面 composer 下方「深照」按钮。

> 说明：Ultra 不再注册 `/guanzhao` 命令、不再挂「观照」按钮——三问观照的命令与按钮入口由 **Pro（guanzhao-mode-ask-pro）** 提供，避免同名命令冲突。两个插件可**同时安装**，互不冲突。

详见 [docs/DETAIL.md](docs/DETAIL.md)。

## 安装

### 方式一：「发现」索引

在 DSH → 发现 → 添加索引源，贴入：

- **私人索引**（本仓库，立即可用）：
  `https://raw.githubusercontent.com/ichuifeng/guanzhao-mode-ask-ultra/main/docs/index.json`
- **公共索引**（社区精选，PR 合并后约 1 天生效）：
  `https://cdn.jsdelivr.net/npm/dsh-plugin-catalog/index.json`

### 方式二：npm

已发布到 npm：`dsh-guanzhao-mode-ask-ultra`（latest 0.1.2），按包名安装即可。

### 方式三：本地目录（开发者）

DSH → Plugins → Add plugin → 选本目录 `dsh-plugin/`。

## 内容

- `index.js`：注册两个技能（`ctx.skills.register`）+ 一个命令（`ctx.commands.register` 的 `/shenzhao`），无网络、无文件权限、无配置。
- `client.js`：web 界面「深照」按钮。
- `cordis.patch.yml`：插入一行插件。
- 详见 `docs/DETAIL.md`。

## 单一事实源

三档内容与契约都在 `tools/sync.mjs`，改措辞只改它，然后跑 `node tools/sync.mjs` 重新生成 `index.js`。
