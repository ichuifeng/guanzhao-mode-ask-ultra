> ⚠️ **本仓库已退役（deprecated）。** Ultra 的「深照 / 完整七层」能力已并入 [guanzhao-mode-ask](https://github.com/ichuifeng/guanzhao-mode-ask) v2.0.0（`/shenzhao` 命令 +「深照」按钮都在那里）。请改装原版；本仓库保留存档，不再更新。

# 观照模式追问器 Ultra · GuanZhao Mode Asker Ultra

**深照（悟V9.0 短版 ≤300 字）→ 完整七层。三问观照请用 Pro。**

- **深照**（`深照一下` / `/shenzhao`）：悟V9.0 框架短版分析，总长 ≤300 字。
- **完整**（`完整 / 逐层 / 展开全部 / 看全部八层` / `/shenzhao full`）：第0层·体 → 第7层·践行的七层推演。

> 三问观照（`观照一下` / `/guanzhao` 命令 +「观照」按钮）由 **Pro（guanzhao-mode-ask-pro）** 提供。Ultra 不再注册 `/guanzhao`、不再挂「观照」按钮，只做深照与完整，因此 **Pro 与 Ultra 可同时安装、互不冲突**。

## 为什么需要 Ultra

- 原版 [`guanzhao-mode-ask`](https://github.com/ichuifeng/guanzhao-mode-ask) 只有三问（内容包）。
- Pro [`guanzhao-mode-ask-pro`](https://github.com/ichuifeng/guanzhao-mode-ask-pro) 是三问的「按一下」体验（`/guanzhao` 命令 +「观照」按钮）。
- **Ultra 把被舍弃的「悟V9.0 框架分析」加回来**：三问照「站在哪」，深照照「落在七层哪一层、根是什么、能推到什么边界」。

三者是**独立产品**，各自维护、独立发布。Pro 与 Ultra 分工明确、可共存：**Pro 独占三问，Ultra 独占深照与完整。**

## 两档一览

| 档 | 触发（自然语言） | 命令 | 按钮 | 输出 |
| --- | --- | --- | --- | --- |
| 深照 | 深照一下（展开/深入/用悟V9.0框架分析/悟一下） | `/shenzhao` | 深照 | 短版 ≤300 字 |
| 完整 | 完整 / 逐层 / 展开全部 / 看全部八层 | `/shenzhao full` | （无，走命令） | 七层推演 |

**按钮读草稿**：web 界面点「深照」按钮 = 深照**输入框里的文本**（草稿为空则深照上一条 AI 回复），等同 `/shenzhao <文本>`。

**不自动升级**：深照绝不自动升级完整——完整只靠显式词触发。

## 怎么装

### 方式一：「发现」索引（推荐）

DSH → 发现 → 添加索引源，贴入下面 URL，然后搜 `guanzhao`：

- **私人索引**（本仓库，立即可用）：
  `https://raw.githubusercontent.com/ichuifeng/guanzhao-mode-ask-ultra/main/docs/index.json`
- **公共索引**（社区精选，本插件 PR 合并后约 1 天生效）：
  `https://cdn.jsdelivr.net/npm/dsh-plugin-catalog/index.json`

### 方式二：npm

已发布到 npm：`dsh-guanzhao-mode-ask-ultra`（latest 0.1.2）。

### 方式三：本地目录（开发者）

DSH → Plugins → Add plugin → 选本仓库 `dsh-plugin/` 目录。

> 「深照」按钮仅 **web 界面**（Explore → DeepSeek 官方网页）可见；iOS App 原生界面不渲染插件界面，请用 `/shenzhao` 命令（三问观照用 Pro 的 `/guanzhao`）。

## 仓库内容

| 路径 | 说明 |
| --- | --- |
| `dsh-plugin/` | DSH 插件包（2 技能 + `/shenzhao` 命令 + web「深照」按钮） |
| `tools/sync.mjs` | 单一事实源：两档内容与契约，生成 `dsh-plugin/index.js` |
| `tools/publish.mjs` | npm 发布脚本（无 npm CLI 时用 Node 直发） |
| `docs/index.json` | 私人索引（供「发现」安装） |

## 边界与限制

- 这是一段提示词 + 技能 + 命令，不是事实核查器，也不替你选边站。
- 悟V9.0 的七层是**框架的推论**（如「一切理论皆意识形态」「资本与共产主义」），输出时区分「框架推论」与「文本事实」，不确定标〔推断〕。
- 插件不联网、不读写文件、不收集数据。

## License

MIT
