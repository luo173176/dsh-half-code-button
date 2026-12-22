# dsh-half-code-button

DeepSeek Harness（DSH）输入框快捷按钮插件：在消息输入框工具栏右侧添加一个「删一半」按钮，点击即发送：

> 代码删掉一半，但原来能干的事，一件都别弄坏。

## 功能

- 按钮位于输入框工具栏右侧，提示词增强按钮左边、发送按钮附近。
- 点击后以这句提示词替换当前草稿并立即发送；草稿里的附件会一并清除，保证发出的只有这句话。
- 提交中按钮禁用，生成中点击按 DSH 原生输入框规则排队。
- 点击不抢输入框焦点，点完可以直接继续打字。
- 按钮文案与提示支持中文 / English，`title` 与 `aria-label` 会说明“替换当前草稿并发送”。

## 安装

需要 DeepSeek Harness 提供 `conversation.input.right` 槽位与 `locale` 服务（当前 desktop profile 已提供）。

```sh
git clone https://github.com/luo173176/dsh-half-code-button.git
```

克隆后，在 DSH 的 **插件 → 添加插件** 里选择本仓库目录（本地目录安装），或让 `plugin_manager` 以该绝对路径执行 `install_bundle`。

## 文件

| 文件 | 作用 |
| --- | --- |
| `client.js` | 客户端插件：注册按钮、点击发送、双语字典 |
| `cordis.patch.yml` | 把插件行插入 DSH profile |
| `index.js` | Host 侧空实现 |
| `package.json` | 插件包清单与 `dsh.client` 声明 |
| `locale/*.json` | 插件市场的标题、描述与详情路径 |
| `docs/DETAIL.md` | 插件详情页文档 |
| `icon.svg` | 插件清单图标 |

## 已知取舍

- 点击会替换当前草稿并立即发送，原草稿不保留。提示气泡已写明这一点。
- 按钮本体是纯文字胶囊样式（使用 DSH 主题令牌，无自绘图标），键盘聚焦沿用浏览器默认轮廓。
