把 Android 安装包放在这个目录，文件名与 `index.html` 里的链接保持一致：

    downloads/app-release.apk

想用别的名字（例如 `万象墨境-1.0.0.apk`）也可以，改 `index.html` 里这一行的 href：

    <a class="btn btn--android" href="downloads/app-release.apk" download>

注意事项
--------
1. GitHub 单个文件上限 100 MB。APK 超过 100 MB 时不要放这里，
   改用 GitHub Releases：在仓库右侧 Releases → Draft a new release →
   上传 APK → 复制资产链接，再把 href 换成那个链接。
2. 首次部署时如果 APK 还没上传，页面仍能正常打开，点击下载会提示
   「安装包暂未就绪」，不会出现 404 白屏。
3. 文件名建议只用英文、数字和短横线，避免空格与中文在部分
   Android 浏览器里被转义出错。
