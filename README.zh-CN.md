<div align="center">
  <img src="extension/assets/icon-128.png" width="76" alt="More Slots 图标" />
  <h1>More Slots · 更多快捷方式</h1>
  <p>保留熟悉的 Chrome 新标签页布局，突破 10 个快捷方式的上限。</p>

  <p>
    <img src="https://img.shields.io/badge/version-1.4.0-0969da?style=flat" alt="版本 1.4.0" />
    <img src="https://img.shields.io/badge/Chrome-Manifest_V3-4285F4?style=flat&logo=googlechrome&logoColor=white" alt="Chrome Manifest V3" />
    <img src="https://img.shields.io/badge/dependencies-zero-2ea44f?style=flat" alt="零依赖" />
    <a href="https://github.com/xolarvill/more-slots/stargazers"><img src="https://img.shields.io/github/stars/xolarvill/more-slots?style=flat&logo=github" alt="GitHub Stars" /></a>
    <a href="https://github.com/xolarvill/more-slots/commits/main"><img src="https://img.shields.io/github/last-commit/xolarvill/more-slots?style=flat" alt="最近提交" /></a>
  </p>

  <p>
    <a href="README.md">English</a> · 简体中文
  </p>
</div>

More Slots 是一个轻量级的 Chrome Manifest V3 扩展，保留白底、Google 标志、居中搜索框与圆形快捷方式图标，同时支持保存最多 1000 个常用网站、自由调整每行列数，以及只在新标签页显示的书签栏。代码为原生 HTML、CSS 和 JavaScript，无需构建即可加载使用。

## 功能特点

- **自由调整快捷方式网格**：默认显示 24 个快捷方式（可设为 1–1000，填 `0` 显示全部），每行支持 3–12 列，窄窗口自动适配，每一行都在搜索框下方居中对齐。最多保存 1000 个网站，超出部分通过「显示更多」展开。
- **拖拽排序与快捷编辑**：支持添加、编辑和移除网站（移除后 10 秒内可撤销）。按住图标或名称拖动即可实时换位排序，也支持悬停三点菜单、右键菜单和键盘操作。
- **熟悉的搜索体验**：支持 Google 搜索、直接输入网址、可开关的 Google 实时联想、本机最近搜索、Google Lens 以及 AI Mode 按钮。
- **仅在新标签页显示的书签栏**：按需授权后在页面顶部展示真实 Chrome 书签，支持嵌套文件夹与「更多书签」折叠，离开新标签页即消失，不改动浏览器全局设置。
- **可选 Chrome 同步与 JSON 备份**：默认将数据保存在本机；可在设置中开启 Chrome 同步，或随时导出、导入 JSON 备份。
- **中英文界面、主题与打开方式**：支持简体中文与英文界面（默认跟随浏览器语言，也可在「自定义 More Slots -> 语言」手动切换），提供浅色、深色、跟随系统三种外观，以及在新标签页打开快捷方式。
- **轻量且重视隐私**：零运行时依赖，无统计追踪、无广告、无远程脚本，也不读取浏览器历史记录。

## 安装与更新

本项目暂未上架 Chrome 网上应用店，无需安装 Node.js 或执行 `npm install`，直接加载本地文件夹即可：

1. 下载本仓库（点击 **Code -> Download ZIP** 并解压，或使用 `git clone` 克隆到本地）。
2. 在 Chrome 地址栏打开 `chrome://extensions`，开启右上角「开发者模式」。
3. 点击「加载已解压的扩展程序」，选择项目中的 **`extension`** 文件夹（包含 `manifest.json` 的目录）。
4. 打开新标签页；如果 Chrome 询问是否保留更改，选择保留。

> [!NOTE]
> - **保留文件夹**：Chrome 会直接从硬盘读取该目录，安装后请勿删除或移动 `extension` 文件夹。
> - **原地更新**：替换或拉取新版 `extension` 文件后，在 `chrome://extensions` 点击本扩展的刷新按钮即可升级，本机快捷方式与设置都会保留。
> - **常用入口**：点击右下角「自定义 More Slots」可调整数量、列数、主题、语言、同步与备份；点击顶部「启用书签栏」即可按需开启书签栏。

## 常见说明

- **浏览器底部的扩展信息栏**：部分 Chrome 版本会在新标签页最底部显示带有扩展名称和「Customize Chrome」按钮的页脚栏。它由浏览器绘制，扩展无法通过代码隐藏；如需关闭，可点击底栏的「Customize Chrome -> Footer / 页脚 -> 在新标签页上显示页脚」。
- **与原生新标签页的区别**：Chrome 不向扩展开放原生快捷方式、Google 账号头像、Doodle 或浏览器主题，无痕窗口也不支持覆盖新标签页。首次使用时会预置 6 个常见公开网站作为可编辑示例。
- **隐私简述**：快捷方式与搜索记录默认只留在本地，Google 实时联想可在设置中随时关闭，书签权限仅在你主动启用时以只读方式申请。

## 相关文档

- [技术细节与隐私说明 (EN)](docs/technical-details.md) — 浏览器限制、图标获取机制、权限清单、CSP 策略及界面规格。
- [开发、更新日志与测试记录 (EN)](docs/development.md) — 本地测试命令、打包方式、版本历史及自动化验证范围。
- [Chrome Sync 使用与验证](docs/chrome-sync.md) — 跨设备同步开启步骤、同步范围、冲突处理与配额限制。
- [固定扩展 ID 说明](docs/fixed-id.md) — 如何通过内置公钥保持多设备安装 ID 一致。

---

Google 与各网站标志归其各自权利人所有，本项目并非 Google 官方产品。
