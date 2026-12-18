# Claude Paper

**简体中文** · [English](README.en.md)

每个站点独立安装、独立更新。每行任选一个版本，两站可以同时使用。

| 站点 | 油猴脚本 | 用户样式 |
| --- | --- | --- |
| LinuxDo | [Tampermonkey](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.js) | [Stylus](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.css) |
| V2EX | [Tampermonkey](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/v2ex-claude.user.js) | [Stylus](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/v2ex-claude.user.css) |

## Claude Paper for V2EX

为 [V2EX](https://www.v2ex.com/) 换上暖纸色或深墨色。只调整背景、文字、链接、按钮和分隔线的颜色，保留原有字体、字号、间距、布局和交互。

安装 [Tampermonkey](https://www.tampermonkey.net/) 或 [Stylus](https://github.com/openstyles/stylus)，点击表格中 V2EX 对应的链接，确认安装后刷新页面。两版效果相同，跟随 V2EX 的浅色、深色或自动设置。自动模式跟随系统。

仅作用于 `https://v2ex.com/` 和 `https://www.v2ex.com/`。油猴版只用 `GM_addStyle` 加载同一份 CSS，不包含 LinuxDo 的楼中楼或头衔功能。

| 浅色 · Tabbit 实测 | 深色 · Tabbit 实测 |
| --- | --- |
| ![V2EX light](docs/assets/v2ex-light.png) | ![V2EX dark](docs/assets/v2ex-dark.png) |

**与 V2EX Polish 同时使用**　启用 Polish 的默认浅色或深色主题时，Claude Paper 跟随 Polish 的明暗设置，只调整配色。更新至 1.0.1 后刷新页面即可。[浅色预览](docs/assets/v2ex-polish-light.png) · [深色预览](docs/assets/v2ex-polish-dark.png)

## Claude Paper for LinuxDo

**一款为 [LINUX DO](https://linux.do/) 打造的 Claude 风格类纸阅读主题。**

暖纸色背景从侧栏延伸到正文，墨色文字搭配陶土色点缀。主题保留论坛默认字体，支持浅色、深色和自动模式。

**只想换外观？** 安装 Stylus 自定义样式。**还想在原楼层展开回复或自定义头衔？** 选择 Tampermonkey（油猴脚本）版。

[安装 Tampermonkey 版](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.js) · [安装 Stylus 版](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.css)

![Claude Paper for LinuxDo 浅色模式截图，侧栏与正文使用统一底色，楼中楼已展开两条回复](docs/assets/theme-preview.png)

<sub>LINUX DO 真实帖子页，展示浅色模式下的楼中楼回复。点击图片查看大图。</sub>

## ✨ 功能特性

| 功能 | 说明 |
| --- | --- |
| 类纸阅读界面 | 侧栏、留白和帖子背景统一，保留分类颜色和选中提示。 |
| 深色模式 | 跟随论坛的浅色、深色或自动设置。 |
| 楼中楼回复 | 点击回复数原地展开讨论，支持嵌套回复、加载更多和跳回原楼。 |
| 自定义头衔 | 选择预设或输入文字，搭配自定义资质图标。 |
| 系统默认字体 | 沿用论坛和系统的字体与字号设置，主题不额外下载字体。 |
| 主题兼容 | 支持 Discourse 的 Default 和 Horizon 布局。 |
| 本地设置 | 头衔和资质仅在当前浏览器显示，不修改论坛账号。 |

## LinuxDo 安装方式

| | Tampermonkey 版 | Stylus 版 |
| --- | --- | --- |
| 浅色 / 深色主题 | 支持 | 支持 |
| 按需展开楼中楼 | 支持 | 不包含 |
| 本地头衔与资质 | 支持 | 不包含 |
| 适合 | 想要主题、楼中楼与本地头衔 | 只想调整外观 |
| 安装入口 | [安装脚本](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.js) | [安装样式](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.css) |

1. 安装对应扩展：[Tampermonkey](https://www.tampermonkey.net/) 或 [Stylus](https://github.com/openstyles/stylus)。
2. 点击上方安装入口，在扩展中确认安装。
3. 刷新 LINUX DO，通过论坛原有设置选择浅色、深色或自动模式。

**只启用一个版本。** 请同时停用原版 KIY 主题或其他重复安装，避免样式叠加。

从 1.5.1 起，Stylus 和中英文界面的 Tampermonkey 显示 **Claude Paper for LinuxDo**。油猴脚本保留原始名称 **LD Claude Theme**，其他语言界面可能仍显示旧名。已安装本仓库版本的用户请在原条目中检查更新，避免重复安装。

## LinuxDo 常见问题 FAQ

### LinuxDo 怎么安装美化主题？

先安装一个浏览器扩展，再点击上方对应的安装链接。若打开后只看到源码，可按以下方式手动安装。

- **Tampermonkey 显示源码：** 新建脚本，用完整文件替换模板并保存。若扩展提示开启脚本执行权限，请按提示操作。
- **Stylus 显示源码：** 在管理面板中新建样式，选择「从 Mozilla 格式导入」，粘贴完整文件并保存。

### 油猴脚本和 Stylus 有什么区别？

两版配色相同。Stylus 只应用样式，油猴版还提供楼中楼和本地头衔设置。二选一即可。

### LinuxDo 怎么开启楼中楼回复？

启用油猴版，打开帖子，点击某层下方的回复数即可展开。没有回复数入口的楼层不会显示展开按钮。

### 如何自定义 LinuxDo 头衔和资质图标？

使用油猴版，进入个人偏好设置的「账号」页，找到「本地头衔与资质（仅本机显示）」。选择预设，或输入头衔、粘贴 HTTPS 图标地址后按回车。点击「恢复默认」可撤销自定义。

### 其他用户能看到我的自定义头衔吗？

看不到。设置保存在当前浏览器，不会同步到其他设备，也不会改变论坛权限。

### 如何开启深色模式？

在论坛的配色设置中选择「深色」。希望跟随系统时选择「自动」，无需另装深色版本。

### 安装后样式没有生效怎么办？

确认扩展已获准访问 `https://linux.do/`，并已启用 **Claude Paper for LinuxDo**。停用重复脚本和其他美化样式，再刷新帖子页。

### 如何更新或卸载主题？

- **更新：** 两个版本均提供 GitHub 更新地址，在现有条目中检查更新。自动检查频率由扩展设置决定。旧版升级后若出现重复条目，只保留一份启用。
- **卸载：** 禁用或删除对应样式 / 脚本，然后刷新页面。

## 在原楼层下，接着读完讨论

Tampermonkey 版在点击回复数后才加载内容。回复仍保留在论坛原来的时间顺序中，展开区提供局部阅读视图。

- 回复的回复可以继续展开，窄屏会减少缩进，给正文留出空间。
- 点击楼层号或「前往原楼」回到上下文。「回复」会调用已呈现原楼的回复按钮，否则先跳转到原楼。点赞只显示数量。
- 支持普通文字、图片、引用、代码、表格与折叠内容。投票、视频、交互嵌入和其他复杂组件请在原楼查看。
- 加载失败可以重试，也可通过「使用原生回复查看」切回论坛原有的回复入口。

楼中楼已通过本地浏览器模拟测试。此前线上验证因代理连接失败中断，真实站点与登录后场景仍需验证，详见 [验证记录](VALIDATION.md)。

<details>
<summary>楼中楼的加载与显示规则</summary>

- 每次最多加载 20 条，可手动继续加载。切换主题会清除内存缓存并取消待处理请求。
- 关闭后重新展开会复用近期结果，超过一分钟后刷新第一页。已展开的讨论为快照，不会实时追加。
- 只有明确记录回复对象的内容才标为直接回复，其他结果会标注为引用或关联内容。
- 展开区保留 HTTPS 链接与图片，并过滤脚本、表单及不安全链接。其他协议的链接请从原楼打开。
- 增强功能依赖论坛原有的回复数入口，缺少入口时不改变该楼层，已经展开的原生回复面板也不会被替换。

</details>

## 兼容性

字体和字号沿用论坛与系统设置，主题不加载字体。

请使用当前版本的 Chrome、Edge、Firefox 或 Safari。样式依赖现代 CSS 特性，已记录的浏览器验证主要来自 Chromium，手机验证使用窄屏模拟。外观与字体渲染可能因系统及论坛主题而不同。

## 权限与资源

LinuxDo 版仅作用于 `https://linux.do/`。脚本声明的扩展权限只有 `GM_addStyle`。楼中楼在展开时使用现有登录会话读取本站回复，不自动发帖。本地头衔与资质设置仅保存在本机 `localStorage`，不会提交到论坛服务器，自定义资质图片地址仅允许 `https://`。

从上游版本切换时，请使用上方链接重新安装，并确保只启用一份主题。

## 开发与验证

构建与静态检查需要 Node.js 18 或更新版本，无需安装依赖：

```powershell
node build.mjs
node --check linux-do-claude.user.js
node --check v2ex-claude.user.js
node check.mjs
node test-identity.mjs
```

修改源文件后重新构建，并提交对应站点的 `.user.css` 和 `.user.js` 安装文件。检查覆盖共享 CSS、配色、默认字体与更新地址。

| 文件 | 用途 |
| --- | --- |
| `v2ex.css` | V2EX 配色 |
| `claude.css` | 主题样式 |
| `inline-replies.mjs` / `inline-replies.css` | 楼中楼交互与样式 |
| `local-identity.mjs` / `local-identity.css` | 本地头衔与资质设置及展示 |
| `build.mjs` | 生成两种安装格式 |
| `check.mjs` / `test-identity.mjs` / `test-replies.mjs` | 静态检查、本地头衔测试与浏览器模拟测试 |

<details>
<summary>运行楼中楼浏览器测试</summary>

需要已安装的 Playwright（含 clock API）与 Google Chrome。Playwright 仅用于测试，不会打包进脚本。

```powershell
# Optional when Playwright is installed outside this checkout.
$env:PLAYWRIGHT_MODULE = 'C:/path/to/node_modules/playwright'
# Optional local screenshots, ignored by Git.
$env:REPLIES_SCREENSHOTS = '1'
node test-replies.mjs
```

测试拦截请求并使用模拟帖子，不连接真实论坛或登录账户。完整证据与限制见 [VALIDATION.md](VALIDATION.md)。

</details>

## 致谢与许可

主题复用了 [KIY7086/LINUX-DO-Theme](https://github.com/KIY7086/LINUX-DO-Theme) 的六组组件样式，配色参考 [yuyinws/v2ex-theme](https://github.com/yuyinws/v2ex-theme) v1.6.0。两站结构不同，本项目并非 V2EX 布局的像素级复刻。

项目采用 [GPL-3.0](LICENSE)。上游版本、字体许可和资源来源见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。这是非官方社区主题，与 LINUX DO、V2EX 或 Anthropic 无隶属关系。

## 特别致谢

感谢 [linux.do 论坛](https://linux.do/) 提供开放、活跃的技术交流社区，也感谢社区成员持续分享经验与反馈。
