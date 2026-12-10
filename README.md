# 行栖指南

一个无广告的中文城市微旅行内容站，使用纯 HTML、CSS 和 JavaScript 构建。没有构建步骤、没有框架依赖、没有追踪像素、没有广告脚本。

## 本地预览

直接在浏览器中打开 `index.html` 即可预览。若要获得更接近线上环境的体验，可将整个文件夹部署到任意静态托管服务。

## 部署前需要替换的内容

1. 将所有 `https://xingqi.guide` 替换为你的真实 HTTPS 域名。涉及页面的 canonical URL、`robots.txt` 和 `sitemap.xml`。
2. 将 `hello@xingqi.guide` 替换为你可正常收信的运营邮箱。
3. 将示例文章扩展为你的真实原创内容，并复核路线、营业时间、图片版权和联系方式。
4. 按托管平台要求，将此文件夹内的全部文件上传到网站根目录。它已经包含 `404.html`、`robots.txt`、`sitemap.xml` 和 `favicon.svg`。

适合的静态托管平台包括 GitHub Pages、Cloudflare Pages、Netlify、Vercel 或你自己的对象存储/CDN。无需 Node.js、数据库或后端。

## Google AdSense 准备情况

这个项目没有加载 AdSense，页面目前保持无广告。它已提供清晰导航、原创示例文章、关于页面、联系页面、隐私政策、使用条款、站点地图和移动端适配，便于后续提交网站审核。

AdSense 并不是网站托管服务。应先将站点发布到自己的域名，再在 AdSense 后台提交审核和验证所有权。审核通过后：

1. 使用 AdSense 后台提供的真实发布商 ID；
2. 将 `ads.txt.example` 中的占位 ID 替换为真实 ID，并将文件重命名为 `ads.txt`；
3. 仅在你决定展示广告的位置加入 AdSense 提供的代码；
4. 根据你的实际广告、Cookie 与数据处理方式更新 `privacy.html`。

审核由 Google 独立决定，网站结构和合规页面可以帮助准备，但不能保证审核结果。

## 维护提示

- 新增文章后，在 `stories.html`、`sitemap.xml` 和首页精选区域补充链接。
- 文章中的地点属于编辑建议，发布前请再次核实营业与访问规则。
- 页脚“广告接入说明”会说明当前无广告状态；`ads.txt.example` 是一个不含有效发布商 ID 的文本模板，未启用广告时请保留其占位状态。
