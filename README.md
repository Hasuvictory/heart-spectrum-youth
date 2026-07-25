# 你的心动偏向哪里？青春期亲密吸引力探索

一个可以直接部署到 GitHub Pages 的中文移动端 H5 测试网站。项目只使用 HTML5、CSS3 和原生 JavaScript，不需要构建工具、后端服务或外部 CDN。

## 项目目录

```text
heart-spectrum-youth/
├─ index.html
├─ privacy.html
├─ 404.html
├─ css/
│  └─ style.css
└─ js/
   ├─ questions.js
   ├─ storage.js
   ├─ scoring.js
   ├─ reports.js
   ├─ poster.js
   └─ app.js
```

## 功能

- 欢迎首页、产品介绍、年龄和知情确认、隐私说明、测试说明、答题、计算过渡、完整结果、结果海报和隐私政策。
- 24 道题，每屏一道，支持上一题、下一题和刷新后继续。
- 使用 `sessionStorage` 临时保存当前浏览器会话里的确认项、答案和结果。
- 提供“立即清除本机记录”按钮。
- 六维结果在浏览器本地计算，不上传答案。
- 使用原生 SVG 绘制六维结果图。
- 使用 Canvas 生成 1080×1440 像素分享海报。

## GitHub Pages 部署步骤

1. 新建仓库，建议命名为 `heart-spectrum-youth`。
2. 将本项目所有文件上传到仓库根目录。
3. 进入仓库的 `Settings`。
4. 打开 `Pages`。
5. 在 `Build and deployment` 中选择 `Deploy from a branch`。
6. Branch 选择 `main`，目录选择 `/root`，保存。
7. 等待部署完成后访问：

```text
https://用户名.github.io/heart-spectrum-youth/
```

## 手机端测试清单

- iPhone Safari：打开首页、完成勾选、答题、生成结果、保存海报。
- Android Chrome：刷新答题页后确认可以继续当前题目。
- 微信内置浏览器：确认按钮高度、弹窗、滚动和 Canvas 海报显示正常。
- 小红书内置浏览器：确认页面无横向滚动，文字不遮挡按钮。
- 隐私验证：不需要注册，不输入姓名、手机号、学校、位置、照片或联系方式。
- 清除记录：点击“立即清除本机记录”后，刷新页面应回到初始状态。
- 无障碍：系统开启减少动画后，页面仍可顺畅使用。

## 常见资源路径和 404 问题

- CSS 和 JS 必须使用相对路径，例如 `css/style.css`、`js/app.js`。
- 不要写 `/css/style.css` 这类根目录路径，否则在 `https://用户名.github.io/heart-spectrum-youth/` 下容易 404。
- 文件名大小写要一致。GitHub Pages 区分大小写，`Style.css` 和 `style.css` 不是同一个文件。
- 如果页面刚部署后 404，等待 1 到 3 分钟后刷新 GitHub Pages 地址。
- 如果首页正常但样式丢失，检查仓库中是否真的存在 `css/style.css`。
- 如果功能按钮无反应，检查 `js/` 目录下的六个脚本文件是否完整上传。
- 如果访问了错误的深层路径，可以从 `404.html` 的“返回首页”重新进入。

## 隐私说明

本项目不接入广告分析 SDK、用户画像 SDK 或第三方统计工具。所有答案和结果只在当前浏览器本地处理，默认保存在 `sessionStorage` 中，关闭当前浏览器会话后可以自然失效。用户也可以随时点击页面中的“立即清除本机记录”。
