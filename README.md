# 资安 · 万象墨境 — 官方下载页

用一张水墨长卷做背景的单页下载站：**Android 直接下载 APK，iPhone / iPad 跳 App Store**。
纯静态（HTML + CSS + 一点点 JS），没有任何构建步骤，直接丢到 GitHub Pages 就能用。

![桌面端](preview/desktop.jpg)
![手机端](preview/mobile.jpg)

---

## 1. 三分钟上线

```bash
cd 本目录
git init -b main
git add .
git commit -m "资安·万象墨境 下载页"
git remote add origin https://github.com/<你的账号>/<仓库名>.git
git push -u origin main
```

然后到仓库 **Settings → Pages**：

- **Source** 选 `Deploy from a branch`
- **Branch** 选 `main`，目录选 `/ (root)`，保存
- 等 1～2 分钟，页面地址就是 `https://<你的账号>.github.io/<仓库名>/`

> 仓库名直接取 `<你的账号>.github.io` 时，地址会变成 `https://<你的账号>.github.io/`（根域名），更适合做下载页。

---

## 2. 换成你自己的东西

只有两个地方必须改：

**① Android 安装包** — 把 APK 放到 `downloads/` 目录，命名 `app-release.apk`。
想用别的文件名，就改 `index.html` 里这一行的 `href`：

```html
<a class="btn btn--android" href="downloads/app-release.apk" download>
```

**② App Store 链接** — 打开 `index.html`，找到 iOS 按钮，把 `href="#"` 换成你的链接：

```html
<!-- 改前 -->
<a class="btn btn--ios" id="btn-ios" href="#" target="_blank" rel="noopener">

<!-- 改后 -->
<a class="btn btn--ios" id="btn-ios"
   href="https://apps.apple.com/cn/app/id1234567890" target="_blank" rel="noopener">
```

链接还留着 `#` 时，按钮会自动变成「即将上架」的灰态，点了只弹提示，不会跳去空页。
填上真实链接后，灰态和提示都会自动消失。

**③ 分享卡片（可选）** — 把 `index.html` 顶部 `og:url` 换成你的正式域名，
否则微信 / X / iMessage 分享出去时拿不到正确的预览图。

---

## 3. 关于大文件

GitHub 单文件上限 **100 MB**，仓库建议小于 1 GB。
APK 超过 100 MB 时别放 `downloads/`，改用 **Releases**：

1. 仓库右侧 **Releases → Draft a new release**
2. Tag 填 `v1.0.0`，标题随便写，把 APK 拖进附件区
3. 发布后右键附件 → 复制链接，形如
   `https://github.com/<账号>/<仓库>/releases/download/v1.0.0/app.apk`
4. 把这个地址填进 Android 按钮的 `href`（`download` 属性可以留着）

---

## 4. 目录结构

```
.
├── index.html              # 页面本体，两处链接都在这里改
├── assets/
│   ├── style.css           # 全部样式，含横竖屏两套排版
│   ├── main.js             # 设备识别、提示条、微信处理（约 100 行）
│   ├── bg.webp             # 横屏背景（2730×1536，292 KB）
│   ├── bg-portrait.webp    # 竖屏背景（左侧竖构图，含题字与飞瀑）
│   ├── og-cover.jpg        # 分享卡片 1200×630
│   ├── icon-180.png        # iOS 添加到主屏的图标
│   └── favicon.svg
├── downloads/              # 放 APK
├── preview/                # 两张预览图
├── .nojekyll               # 关掉 Jekyll，GitHub Pages 直接按静态文件发
└── .gitignore
```

---

## 5. 页面做了什么（改起来心里有数）

| 场景 | 行为 |
| --- | --- |
| 横屏 / 桌面 | 整图铺满，按钮居中压在画面下方的水面留白处 |
| 竖屏手机 | 自动切到竖构图，画面占上半屏、底边渐隐进纸色，按钮竖排落在纸上 |
| 宽高比 < 16:9（如 4:3 屏） | 背景偏左取景，保证左上角题字不被裁掉 |
| iPhone / iPad | App Store 按钮描一圈朱砂细边，排在前面 |
| Android | Android 按钮描边，排在前面 |
| 微信内置浏览器 | 顶部提示「点右上角 → 在浏览器中打开」，因为微信会拦 APK 下载 |
| App Store 链接未填 | 按钮灰态，点击弹「iOS 版即将上架」 |
| APK 还没上传 | 点击弹「安装包暂未就绪」，不会出现 404 白屏 |
| 系统开启「减少动态效果」 | 背景缓慢呼吸、按钮入场动画全部关闭 |

背景图上的题字「资安 · 万象墨境 / 墨生六色 · 色见万象」已经烧在图片里，
所以页面上没有再做一份大标题，避免重复。

想改文案就搜 `index.html` 里的 `官方发布`、`© 2026` 两行；
想改按钮配色，`assets/style.css` 顶部的 CSS 变量（`--ink`、`--seal`、`--paper`）改一处即可。

---

## 6. 本地预览

```bash
# 任意一个都行
python -m http.server 8000
npx serve .
```

然后打开 <http://localhost:8000>。

> 直接双击 `index.html` 也能看，但那时是 `file://` 协议，
> 「APK 是否存在」的探测会被跳过，属于预期行为。

---

## 7. 常见问题

**手机上点下载没反应？**
先确认 APK 真的在 `downloads/app-release.apk`。GitHub Pages 大小写敏感，
`App-release.apk` 和 `app-release.apk` 是两个文件。

**Android 提示「禁止安装未知来源应用」？**
系统设置里给当前浏览器（或文件管理器）开启「允许安装未知应用」，这属于安卓的系统限制。

**换了自定义域名后分享没图？**
`og:image` 用的是相对路径，部分平台不认。把 `index.html` 里的
`<meta property="og:image" content="assets/og-cover.jpg">` 换成
`https://你的域名/assets/og-cover.jpg` 即可。
