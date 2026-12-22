# Typography for Hugo

一款面向中文写作的 Hugo 博客主题。桌面端把竖排刊头和导航放在右侧，正文铺在细方格纸上。手机端将刊头收至页顶，留出整行宽度给文章。

沿用 [Makito 的 Hexo Typography](https://github.com/sumimakito/hexo-theme-typography) 的视觉设计，以 Hugo 模板、CSS 和 TypeScript 实现，交互脚本由 Hugo 自动编译为浏览器可运行的 JavaScript。主题自带中文宋体，无需 Node.js、外部字体服务或搜索后端。

[快速预览](#快速预览) · [安装主题](#安装主题) · [配置](#配置) · [写作](#写作) · [图片与图床](#图片与图床) · [发布](#发布) · [参与贡献](#参与贡献)

![别册首页，右侧是竖排刊头，左侧是四篇文章摘要](images/desktop.png)

<p align="center">
  <img src="images/dark.png" width="72%" alt="深色模式下的代码高亮、复制按钮和文章目录">
  <img src="images/mobile.png" width="25%" alt="移动版首页及顶部导航">
</p>

## 快速预览

需要 **Hugo 0.150.0 或更高版本**。标准版即可，当前示例使用 0.150.0 验证。用 `hugo version` 检查本机版本。

下载或克隆本仓库，将目录命名为 `hugo-theme-typography`。通过 GitHub 下载 ZIP 时，解压后的目录名通常带有 `-main`，请去掉该后缀。在主题根目录运行以下命令。

```sh
hugo server --source exampleSite --themesDir ../.. --port 13131 --renderToMemory
```

打开 [localhost:13131](http://localhost:13131/)，按 Ctrl+C 停止。这里的 `--themesDir` 相对于 `exampleSite`，用于让示例站找到外层的主题目录。

示例站「别册」共 8 篇文章，每页 4 篇。首页可对照下表检查渲染效果，第二页是散文样稿。[归档页](exampleSite/content/archives/index.md) 按年份分组。

| 示例源码 | 可以试什么 |
| --- | --- |
| [Markdown 语法测试](exampleSite/content/posts/markdown.md) | 展开目录，检查嵌套列表、任务清单、表格对齐与脚注回跳 |
| [代码高亮与复制](exampleSite/content/posts/code.md) | 切换深色模式，复制代码，在窄屏上横向滚动长行 |
| [旁注与折叠栏](exampleSite/content/posts/components.md) | 展开答案，按 `/` 搜索正文里的“车筐”，用方向键选择结果，按 Enter 打开，按 Esc 关闭 |
| [多语言混排](exampleSite/content/posts/typography.md) | 对比中、英、日文字形和标点，查看关闭目录后的版式 |

## 安装主题

### 从示例创建博客

以下命令适用于 macOS 和 Linux。从本仓库根目录运行，使用一个尚不存在的 `../my-blog` 目录。

```sh
hugo new site ../my-blog
mkdir -p ../my-blog/themes/hugo-theme-typography
cp -R layouts assets static hugo.toml theme.toml LICENSE ../my-blog/themes/hugo-theme-typography/
cp exampleSite/hugo.toml ../my-blog/
cp -R exampleSite/content/. ../my-blog/content/
cd ../my-blog
hugo server
```

打开 [localhost:1313](http://localhost:1313/)。这是独立副本。替换示例文章时，请同时修改 `content/about/index.md` 中指向这些文章的 `relref` 链接，否则 Hugo 会报告找不到页面。

### 接入已有博客

将本仓库放在站点的 `themes/hugo-theme-typography/` 下。也可以在站点根目录执行 `git submodule add <仓库克隆地址> themes/hugo-theme-typography`，将占位符替换为 GitHub 的 **Code → HTTPS** 地址。使用子模块时，其他环境拉取后需运行 `git submodule update --init --recursive`。

把下节配置合并到站点的 `hugo.toml`，保留已有内容和域名。若要启用归档，复制 [归档入口](exampleSite/content/archives/index.md) 到站点的 `content/archives/index.md`。关于页可以直接新建 `content/about/index.md`。在站点根目录运行 `hugo server`。

## 配置

[完整示例配置](exampleSite/hugo.toml) 包含图库地址示例和图片段落设置。下面列出常用项，已有的 TOML 表只需补充字段。

```toml
baseURL = "https://example.org/"
languageCode = "zh-CN"
title = "别册"
theme = "hugo-theme-typography"
hasCJKLanguage = true

[pagination]
pagerSize = 4

[params]
author = "Shane"
subtitle = "Supplement"
seal = "试刊"
mainSections = ["posts"]
search = true
# imageBaseURL = "https://img.example.com/"
```

| 设置 | 作用 |
| --- | --- |
| `title`、`subtitle`、`seal` | 两个汉字的站名会自动使用短刊头版式，手机端横排显示，屏宽小于 350px 时隐藏英文副标题，印章建议用两个字。省略副标题或印章即可隐藏对应元素 |
| `author` | 页脚署名，缺省时使用站名 |
| `mainSections` | 首页、归档和搜索收录的栏目，默认是 `["posts"]`。文章在 `content/blog/` 时改为 `["blog"]` |
| `search` | 默认开启。设为 `false` 可隐藏搜索按钮并停止生成新索引 |
| `pagerSize` | 每页文章数。示例设为 4，便于查看分页效果 |

默认导航按页面是否存在显示首页、归档、标签和关于。文章分类可从日期旁的链接进入。需要自定义导航时，在站点配置中为每个入口添加一段 `[[menus.main]]`。一旦配置，整个默认菜单都会被替换。

```toml
[[menus.main]]
name = "首页"
pageRef = "/"
weight = 10

[[menus.main]]
name = "归档"
pageRef = "/archives"
weight = 20
```

主题界面目前为简体中文，适用于单语言站点。要调整纸色、墨色和方格密度，可将 [main.css](assets/typography/main.css) 复制到站点的 `assets/typography/main.css`，修改开头的颜色变量与 `body` 的 `background-size`。站点同路径文件会覆盖主题样式。CSS 和 JS 依据文件内容生成带指纹的文件名。升级旧版时，请把自定义的样式改动合并到新版的 `assets/typography/main.css`，旧版 `static/typography/` 下的文件不再加载。

手机端的刊头、导航与标题优先使用站点自托管的宋体。首屏常用字使用小型子集，遇到未包含的简体字再加载较大的字库。桌面中文优先使用系统宋体。英文标题优先使用 Songti SC，刊头英文副标题优先使用 Georgia。缺少这些字体的设备自动使用站内的 Crimson Text 半粗体和常规体。正文沿用系统无衬线字体。请保留 `static/typography/fonts/` 下的字体和许可证。

站点图标位于 [static](static/)。默认图标以翻页的轮廓组成「别册」的首字母 B，SVG 版本会随系统深浅色切换。在自己的站点 `static/` 目录放入同名的 `favicon.svg`、`favicon.ico` 和 `apple-touch-icon.png` 即可替换默认图标。

## 写作

在站点根目录运行 `hugo new content posts/first.md`，然后编辑 `content/posts/first.md`。下面是一篇完整文章。

```markdown
---
title: 桌上的一封信
date: 2026-03-01
draft: false
categories: [随笔]
tags: [书信, 阅读]
toc: true
---

第一段会显示在首页。
<!--more-->

## 信封

{{< note "页边小字" >}}
邮戳上的月份是 **三月**。
{{< /note >}}

{{< fold "展开信纸" >}}
今天下雨了。窗台上的薄荷又长出了两片新叶。
{{< /fold >}}
```

- **摘要**优先采用文章头部的 `description`。否则使用 `<!--more-->` 之前的内容，未设置分隔符时由 Hugo 自动摘要。
- **目录**默认收录二、三级标题，设置 `toc: false` 可对单篇关闭。文章页还提供阅读进度、预计阅读时间和同栏目相邻文章链接。
- **代码**用带语言名的围栏代码块，语言标识可写 `python` 或 `js`。复制按钮依赖浏览器剪贴板权限，请使用 localhost 或 HTTPS。
- **搜索**首次打开时加载公开的全文索引，匹配标题、正文和标签，最多展示 30 条结果。

[查看搜索弹窗截图](images/search.png)

## 外观与代码块

导航旁的外观按钮以显示器表示 **跟随系统**，以太阳表示 **浅色**，以月亮表示 **深色**。初次访问默认跟随系统。点击图标即可轮换三种模式，首次从自动模式切换时会选择与系统相反的外观。悬停可查看当前模式和下一步操作，键盘可用 Tab 聚焦后按空格或回车切换。浏览器会记住手动选择。

代码块内的首行左侧显示语言名，右侧可复制代码。横向滚动长代码时，语言名和复制按钮保持原位。省略语言时显示 Text，无法高亮的语言保留原有标签并显示纯文本。示例见 [代码测试文章](exampleSite/content/posts/code.md)。

````markdown
```bash
hugo version
```
````

[浅色代码块](images/code.png) 和 [深色代码块](images/dark.png) 分别使用纸白和墨蓝底色。[代码渲染模板](layouts/_default/_markup/render-codeblock.html) 使用 Hugo 的 Chroma 类名。在 [main.css](assets/typography/main.css) 顶部，`:root` 定义浅色配色，`:root[data-mode="dark"]` 定义深色配色。可分别修改以下变量。

| 变量 | 控制内容 |
| --- | --- |
| `--code-bg`、`--comment` | 背景与注释 |
| `--keyword`、`--operator`、`--punctuation` | 关键字、运算符与标点 |
| `--variable`、`--function`、`--type` | 变量、函数与类型 |
| `--string`、`--number` | 字符串与数字 |

具体着色取决于 Chroma 对每种语言的语法分类。需要调整某种标记时，可修改同一文件中以 `.chroma` 开头的选择器。

## 图片与图床

文章支持标准 Markdown 图片。主题会添加替代文本、延迟加载和异步解码，图片宽度不会超过正文。远程图片由读者的浏览器直接访问，构建时不会自动下载、压缩或备份。请使用无需登录、允许外链的稳定 HTTPS 图片直链。

| 存放方式 | 文件位置或地址 | 文章写法 |
| --- | --- | --- |
| 与文章一起保存 | `content/posts/lake/index.md` 旁的 `lake.webp` | `![湖面](lake.webp)` |
| 全站共享 | 站点的 `static/gallery/2026/lake.webp` | `![湖面](gallery/2026/lake.webp)` |
| 任意外部直链 | 自己的图床或公开对象存储 | `![湖面](https://img.example.com/2026/lake.webp)` |

### 统一切换图库地址

主题为 Markdown 图片保留了 `gallery/` 前缀。路径开头不要加斜杠。默认从站点的 `static/gallery/` 读取，部署到子目录时会自动补上站点前缀。要把这些图片独立托管，将文件按原有相对路径上传到图床，然后在站点 `hugo.toml` 已有的 `[params]` 下添加一行。

```toml
imageBaseURL = "https://img.example.com/"
```

此时 `![湖面](gallery/2026/lake.webp)` 会指向 `https://img.example.com/2026/lake.webp`。图片只需上传到图床，文章无需修改。此设置仅处理 Markdown 图片的 `gallery/` 前缀，不会修改外部直链，也不会自动上传或列出相册。测试新地址可用后，再决定是否移除站点中的图片副本。

### 用独立域名搭建图床

1. 准备一个用于公开博客图片的存储空间。例如在 Cloudflare R2 新建专用存储桶，按年份或文章目录[上传图片](https://developers.cloudflare.com/r2/objects/upload-objects/)，示例对象名为 `2026/lake.webp`。
2. 按 [R2 自定义域名指南](https://developers.cloudflare.com/r2/buckets/public-buckets/) 为该桶连接自己的子域名，例如 `img.example.com`。公开访问只用于可公开的图片。不要将私密相册、上传密钥或访问令牌放进主题和文章。
3. 在未登录的浏览器中打开完整图片地址，确认直接显示图片。设置上面的 `imageBaseURL`，重新构建博客并检查文章。
4. 如果已有静态文件服务器，也可让 HTTPS 子域名指向独立图片目录，按同样的路径上传文件。建议上传前生成适合网页的尺寸，另行备份原图。

## 发布

在自己的博客根目录将 `baseURL` 改为最终网址，再运行 `hugo --minify`。例如 GitHub Pages 项目站点可使用 `https://用户名.github.io/仓库名/`，保留末尾斜杠。将本次构建生成的 `public/` 内容发布到静态托管服务。

发布前检查站名、署名、示例文章和关于页。生产构建不带 `-D`。建议从空输出目录构建，部署时同步移除过期文件，避免旧文章或旧搜索索引继续公开。

## 参与贡献

模板位于 [layouts](layouts/)，[main.ts](assets/typography/main.ts) 负责阅读进度和代码复制，并加载 [search.ts](assets/typography/search.ts) 的搜索逻辑。[mode.ts](assets/typography/mode.ts) 在样式表之前执行，避免首次绘制时出现错误的主题颜色。可复现的示例放在 [exampleSite](exampleSite/)。提交改动前，在主题根目录运行以下检查。

```sh
hugo --source exampleSite --themesDir ../.. --minify --panicOnWarning
```

Hugo 的 `js.Build` 负责转译和打包。常规预览和发布只需要 Hugo。修改 TypeScript 时，建议另行运行严格类型检查，以下命令需要 Node.js 和 npm，不会在主题目录生成 JavaScript 文件。

```sh
npm exec --yes --package=typescript@5.9.3 -- tsc --noEmit
```

涉及样式时，请检查桌面与手机宽度、浅色与深色模式。报告问题时附上 Hugo 版本、浏览器、复现步骤和相关 Markdown 片段。

## 致谢与许可

视觉设计源自 Makito 的 [Hexo Theme Typography](https://github.com/sumimakito/hexo-theme-typography)。本项目采用 [MIT 许可证](LICENSE)，保留原作者版权及许可声明。

字体来自 [Noto Serif SC](https://fontsource.org/fonts/noto-serif-sc)（Fontsource 5.3.2），包括主题裁剪的 Biece Song 子集。字体按 [SIL Open Font License 1.1](static/typography/fonts/OFL.txt) 分发。

英文备选字体 [Crimson Text](https://fontsource.org/fonts/crimson-text)（Fontsource 5.3.1）按 [SIL Open Font License 1.1](static/typography/fonts/Crimson-Text-OFL.txt) 分发。
