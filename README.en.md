# Claude Paper

[简体中文](README.md) · **English**

Each site installs and updates separately. Choose one edition per row. You can use both sites together.

| Site | Userscript | User style |
| --- | --- | --- |
| LinuxDo | [Tampermonkey](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.js) | [Stylus](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.css) |
| V2EX | [Tampermonkey](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/v2ex-claude.user.js) | [Stylus](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/v2ex-claude.user.css) |

## Claude Paper for V2EX

Give [V2EX](https://www.v2ex.com/) warm paper or dark ink colors. Only backgrounds, text, links, buttons and dividers change color. Fonts, sizes, spacing, layout and interactions stay intact.

Install [Tampermonkey](https://www.tampermonkey.net/) or [Stylus](https://github.com/openstyles/stylus), open the matching V2EX link above, confirm and reload. Both editions follow the V2EX light, dark or automatic setting. Auto follows the system.

Limited to `https://v2ex.com/` and `https://www.v2ex.com/`. The userscript only injects the same CSS via `GM_addStyle`. Inline replies and local titles remain exclusive to LinuxDo.

| Light in Tabbit | Dark in Tabbit |
| --- | --- |
| ![V2EX light](docs/assets/v2ex-light.png) | ![V2EX dark](docs/assets/v2ex-dark.png) |

**Using V2EX Polish**　Claude Paper 1.0.1 follows the default light and dark themes in Polish while keeping its layout. Reload after updating. [Light preview](docs/assets/v2ex-polish-light.png) · [Dark preview](docs/assets/v2ex-polish-dark.png)

## Claude Paper for LinuxDo

**A Claude-inspired paper theme for [LINUX DO](https://linux.do/).**

A warm paper background runs from the sidebar to the posts, with dark ink and terracotta accents. The theme keeps the forum’s default fonts and follows its light, dark or automatic color setting.

Choose the **Stylus** user style for appearance alone, or install the **Tampermonkey** userscript to expand replies under each post and customize your local title and flair.

[Install for Tampermonkey](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.js) · [Install for Stylus](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.css)

![Claude Paper for LinuxDo on a topic page in light mode with a matching sidebar and two inline replies expanded](docs/assets/theme-preview.png)

<sub>Screenshot of a live LINUX DO topic with inline replies expanded in light mode. Click to view full size.</sub>

## ✨ Features

| Feature | Details |
| --- | --- |
| Paper-like reading surface | The sidebar, gutters and posts share one background. Category colors and selection cues stay visible. |
| Dark mode | Follows the forum’s Light, Dark or Auto setting. |
| Inline replies | Expand nested replies, load more or jump back to the original post. |
| Custom titles | Choose a preset or enter your own title and pair it with a flair icon. |
| Native fonts | Keeps forum and system font settings without downloading extra fonts. |
| Theme compatibility | Supports the Default and Horizon layouts in Discourse. |
| Local settings | Title and flair changes stay in this browser and leave your forum account unchanged. |

## Choose your LinuxDo edition

| | Tampermonkey | Stylus |
| --- | --- | --- |
| Light / dark theme | Included | Included |
| On-demand inline replies | Included | Not included |
| Local title and flair overrides | Included | Not included |
| Best for | Theme, inline replies, and local title/flair | Appearance only |
| Install | [Get the script](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.js) | [Get the style](https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.css) |

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Stylus](https://github.com/openstyles/stylus).
2. Open the matching install link above and confirm in the extension.
3. Refresh LINUX DO and select Light, Dark, or Auto in the forum's existing settings.

**Enable only one edition.** Disable the original KIY theme and duplicate installations to avoid overlapping styles.

Starting with 1.5.1, Stylus and the English and Chinese interfaces of Tampermonkey show **Claude Paper for LinuxDo**. The userscript keeps **LD Claude Theme** as its base name, so other locales may show that name. If you installed from this repository, check for updates on the existing entry to avoid duplicates.

## LinuxDo FAQ

### How do I install the LinuxDo theme?

Install one browser extension, then open its matching install link above. If you see source code, use the manual steps below.

- **Tampermonkey shows source text:** create a script, replace the entire template with the file, and save. Follow any extension prompt to enable script execution.
- **Stylus shows source text:** create a style in its dashboard, choose **Import from Mozilla format**, paste the complete file, and save.

### What’s the difference between Tampermonkey and Stylus?

Both use the same colors. Stylus changes appearance only. Tampermonkey also adds inline replies and local profile customization. Enable just one edition.

### How do I expand inline replies?

With Tampermonkey enabled, click the reply count below a post. Posts without a native reply count have no expansion button.

### How do I customize my title and flair?

In the Tampermonkey edition, open Preferences → Account and find **本地头衔与资质（仅本机显示）**. Choose a preset or enter a title or HTTPS icon URL and press Enter. Select **恢复默认** to reset.

### Can other users see my custom title?

No. Changes stay in the current browser. They do not sync across devices or change forum permissions.

### How do I enable dark mode?

Choose Dark in the forum’s color settings, or Auto to follow your system. Both editions include dark mode.

### What if the theme doesn’t appear?

Allow the extension to access `https://linux.do/`, enable **Claude Paper for LinuxDo**, disable duplicate scripts and competing styles, then reload the topic.

### How do I update or uninstall the theme?

- **Updates:** both editions include GitHub update URLs. Check for updates in the existing entry. Automatic checks follow your extension settings. Keep only one entry enabled when upgrading from an older version.
- **Uninstall:** disable or remove the style or script, then refresh the page.

## Read the discussion where it started

The Tampermonkey edition fetches replies only after you click a reply count. Original posts remain in chronological order, with the expanded panel providing a local reading view.

- Expand replies to replies, with shallower indentation on narrow screens.
- Floor numbers and **前往原楼** open the original post. **回复** uses that post's native reply button when rendered, or navigates to it first. Likes are counts only.
- Read ordinary text, images, quotes, code, tables, and details. Open the original post for polls, video, interactive embeds, and other rich widgets.
- Retry failed requests or choose **使用原生回复查看** to restore the native reply control.

Inline replies have local browser-fixture coverage. Earlier live validation stopped after proxy connection failures. Current site integration and signed-in behavior still need verification. See [the validation record](VALIDATION.md).

<details>
<summary>Loading and display behavior</summary>

- Load up to 20 replies per page, with an explicit load-more control. Topic navigation clears the in-memory cache and cancels pending requests.
- Reopening uses recent results and refreshes the first page after one minute. Open panels are snapshots, not live feeds.
- Only replies with an explicit parent are shown as direct children. Other results are labelled as references or related posts.
- Panels retain HTTPS links and images while filtering scripts, forms, and unsafe links. Open other URL schemes from the original post.
- The enhancement requires the native reply-count control. Missing controls leave the post untouched, and already-open native reply panels are preserved.

</details>

## Compatibility

Text follows forum and system font settings. The theme loads no fonts.

Use a current Chrome, Edge, Firefox, or Safari. The stylesheet requires modern CSS features. Recorded browser checks primarily use Chromium, with mobile checks based on narrow viewport emulation. Rendering varies by operating system and forum theme.

## Permissions and resources

The LinuxDo edition applies only to `https://linux.do/`. The script's only declared extension grant is `GM_addStyle`. Expanding replies reads the forum through your existing session without automatic posting. Local title and flair overrides are stored only in browser `localStorage`, never submitted to the forum, and custom flair image URLs require `https://`.

To switch from the upstream version, reinstall from the links above and keep only one copy enabled.

## Development and checks

Building and static checks require Node.js 18 or later, with no dependency installation:

```powershell
node build.mjs
node --check linux-do-claude.user.js
node --check v2ex-claude.user.js
node check.mjs
node test-identity.mjs
```

Rebuild after source changes and commit the affected site’s `.user.css` and `.user.js` installers. Checks cover shared CSS, palette values, native fonts, and update URLs.

| File | Purpose |
| --- | --- |
| `v2ex.css` | V2EX colors |
| `claude.css` | Theme styles |
| `inline-replies.mjs` / `inline-replies.css` | Inline reply behavior and styles |
| `local-identity.mjs` / `local-identity.css` | Local-only title and flair controls and overrides |
| `build.mjs` | Both installation formats |
| `check.mjs` / `test-identity.mjs` / `test-replies.mjs` | Static checks, local identity tests, and browser fixtures |

<details>
<summary>Run the inline reply browser tests</summary>

Use an installed Playwright with its clock API and Google Chrome. Playwright is a test tool only and is not bundled into the userscript.

```powershell
# Optional when Playwright is installed outside this checkout.
$env:PLAYWRIGHT_MODULE = 'C:/path/to/node_modules/playwright'
# Optional local screenshots, ignored by Git.
$env:REPLIES_SCREENSHOTS = '1'
node test-replies.mjs
```

Tests intercept requests and use synthetic posts. They do not contact the live forum or use a signed-in account. See [VALIDATION.md](VALIDATION.md) for evidence and limits.

</details>

## Credits and license

Adapted from six component styles in [KIY7086/LINUX-DO-Theme](https://github.com/KIY7086/LINUX-DO-Theme), with the palette of [yuyinws/v2ex-theme](https://github.com/yuyinws/v2ex-theme) v1.6.0. The forums have different structures, so this is not a pixel-identical V2EX layout.

Licensed under [GPL-3.0](LICENSE). See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for pinned sources, font licenses, and attribution. This is an unofficial community theme, not affiliated with LINUX DO, V2EX, or Anthropic.

## Special thanks

Thanks to the [linux.do forum](https://linux.do/) for providing an open, active community for technical discussion, and to its members for sharing ideas and feedback.
