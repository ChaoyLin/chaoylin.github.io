# Chaoyang Lin | Personal Website

This is a self-contained, multi-page personal website with English and Chinese content, research filters, academic profile links, and a light/dark theme. It has no build step and does not require a database.

## 本地查看

直接在浏览器打开 `index.html` 即可查看。也可以在本目录用 Python 启动一个仅本机可访问的预览服务：

```powershell
python -m http.server 4318 --bind 127.0.0.1
```

浏览器访问 `http://127.0.0.1:4318/`。若端口已被其他程序使用，将命令和地址中的 `4318` 改为其他空闲端口。

## 页面结构

- `index.html`：个人介绍、照片和研究方向。
- `research.html`：研究论文、分类筛选、投稿状态，以及“更多链接”。
- `education.html`：教育背景。
- `contact.html`：邮箱和学术、社交主页链接。

顶部导航会打开独立网页，而不是滚动到同一页的其他部分。每页都可以直接打开、刷新或分享。语言选择通过地址中的 `?lang=en` 或 `?lang=zh` 随站内链接保留；深浅色选择保存在浏览器本地。

## 修改内容

- `site-data.js`：中英文介绍、论文、教育背景和学术主页链接。
- 四个 `.html` 文件：各自页面的结构，以及共用导航和页脚。修改导航时请同步四页；邮箱及个人社交链接也有静态副本，修改时应一并更新。
- `styles.css`：颜色、字体、布局和手机样式。
- `app.js`：跨页链接、当前页面标记、语言、主题、论文筛选、复制和内容渲染。
- `assets/portrait.jpg`：个人照片。

## 添加论文全文

已在 SSRN（论文预印本平台）公开的论文可用 `url` 保存摘要页地址，设置 `linkType: 'ssrn'`，并用 `status` 记录中英文投稿状态。主页会显示对应状态及阅读入口；已投稿不等于已发表。

1. 在网站目录创建 `papers` 文件夹，放入你确认可以公开的论文文件，例如 `papers/portfolio-solver.pdf`。
2. 在 `site-data.js` 对应论文条目中，将 `pdf: null` 改为 `pdf: 'papers/portfolio-solver.pdf'`。
3. 刷新页面。该论文会显示“阅读论文”链接，并移除未公开稿件的邮件索取入口。

只应加入已经获得公开授权的版本。论文题目、描述、合作者、发表状态和日期应在正式上线前再次核对。

## 公开范围

网站包含个人介绍、研究论文、教育背景和联系方式。研究侧栏的“更多链接”包括 Google Scholar、GitHub 和 LinkedIn。

网站不使用访问统计、外部字体服务、登录系统或追踪代码。字体、图标和照片均从本地文件加载。邮件链接会调用访客设备配置的邮件应用。

## 发布与更新

本网站通过 GitHub Pages，也就是 GitHub 提供的静态网页托管服务发布：

- 网站地址：<https://chaoylin.github.io/>
- 公开仓库：<https://github.com/ChaoyLin/chaoylin.github.io>
- 发布来源：`main` 分支的根目录 `/`，无需安装依赖或运行构建命令。

在本地修改并预览后，将需要发布的文件提交并推送到 `main` 分支，GitHub 会自动更新网站。发布前请检查提交的文件清单，确认所有内容均适合公开。所有站内资源使用相对路径；请保留 `.nojekyll` 文件。

## 第三方资源

- Lucide icons: local distribution, license in `assets/lucide-LICENSE.txt`.
- Inter variable font by Rasmus Andersson: downloaded from the official Inter distribution, SIL Open Font License in `assets/inter-LICENSE.txt`.
- Portrait: provided by the site owner.
