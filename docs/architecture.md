# 代码架构

## 技术栈

| 层级 | 技术 |
| --- | --- |
| 应用 | Next.js 16、React 19、TypeScript |
| UI | Fumadocs UI 16、Tailwind CSS 4 |
| 内容 | Fumadocs Core 16、Fumadocs MDX 15、Zod |
| 搜索 | Fumadocs 静态搜索客户端 |
| 批注 | Selection / Range API、CSS Custom Highlight API、localStorage |
| 工程 | pnpm 10.17.1、GitHub Actions、Vercel |

Next.js 使用 `output: 'export'`，构建产物为 `out/`。阅读和批注功能均在浏览器运行，当前无需数据库、登录、GitHub Token 或运行时后端。

## 页面与项目结构

| 路由 | 功能 |
| --- | --- |
| `/` | 文章首页 |
| `/topics`、`/topics/<topic>` | 专题总览与按日期倒序的专题列表 |
| `/nsh/<slug>` | NSH 问答，发布后生成阅读页 |
| `/posts/<slug>` | 文章详情、Zen 阅读、本地批注 |
| `/categories` | 分类列表 |
| `/categories/<category-slug>` | 分类文章 |
| `/tags` | 标签列表 |
| `/tags/<tag-slug>` | 标签文章 |

核心文件：

```text
app/
  global.css                       全局样式、Zen 与批注样式
  [collection]/[slug]/page.tsx     共享阅读入口，按专题生成导航
  (home)/topics/                   专题总览与专题列表
components/
  blog/
    article-navigation.tsx         按需展开的文章列表
    article-meta.tsx               文章元数据
    zen-reading-toggle.tsx         专注模式、阅读进度与位置恢复
    reading-annotations.tsx        划线、批注编辑、侧栏与导出
  search.tsx                       静态搜索对话框
  root-provider.tsx                全局 Provider
lib/
  source.ts                        MDX collection 与 schema
  posts.ts                         发布文章、分类和标签聚合
  annotations.ts                   批注类型、持久化读取与文本锚点
  layout.shared.tsx                 公共导航配置
content/<collection>/              MDX 文章
.github/workflows/
  owner-auto-merge.yml             个人 PR 自动合并
next.config.mjs                    Next.js 静态导出配置
```

首页和聚合页使用 HomeLayout，文章使用 Fumadocs Notebook DocsLayout / DocsPage。搜索索引在构建阶段生成，由浏览器读取。

## 批注实现

数据保存在 `localStorage` 的 `ai-blog:annotations:v1` 键中，包含文章 slug、标题、URL、引用原文、前后文、文本偏移、批注内容和时间戳。文章更新后会尝试依据引用及上下文恢复定位，无法定位的批注仍保留在列表中。

批注交互由 `components/blog/reading-annotations.tsx` 管理，文本锚点捕获与恢复由 `lib/annotations.ts` 提供。高亮优先使用 CSS Custom Highlight API，旧浏览器使用矩形覆盖层。保持 MDX 渲染与批注存储分离，避免直接修改正文 DOM。

### 批注交互

桌面端选中正文后按 H（或点击工具栏「划线」）打开编辑框，触屏优先设备保留选区完成后的自动弹窗。快捷键仅在有效正文选区内生效，输入框、搜索、文章导航及批注编辑期间跳过触发。编辑框中使用 Cmd/Ctrl + Enter 保存，Esc 取消。打开编辑框时克隆 Range，编辑期间通过独立高亮保持原文可见；弹窗显示完整引用预览，并根据实际尺寸及视口计算位置。保存、悬停和定位使用独立强调状态，不改变持久化 schema。批注面板采用桌面抽屉、移动端底部面板，动效遵循 prefers-reduced-motion。无法定位的批注保留记录并禁用原文定位操作。

### 阅读导航

文章顶部阅读工具栏统一提供文章列表与 Zen 入口。文章抽屉默认收起，支持标题和分类筛选、当前文章定位、日期与分类展示，关闭后释放阅读空间。Z 切换 Zen，Esc 退出；输入框、搜索和批注弹窗打开时避免触发快捷键。

### 专题隔离

`lib/source.ts` 扫描 `content/<collection>/<slug>.mdx`。`lib/topics.ts` 按 URL 前缀匹配专题，`lib/posts.ts` 过滤草稿并分组。分类和标签仅统计普通文章。读者从专题进入原文章 URL，继续使用原 slug 作为批注键。

普通文章搜索使用 `/api/search`，专题总览使用 `/api/topic-search/all`，专题列表和正文使用 `/api/topic-search/<topic>`。阅读器的侧栏、上下篇和文章抽屉按同一归属生成。

### 正文排版

阅读配色和段落间距限定在 `.reading-annotations .prose` 内，普通模式和 Zen 共用。带链接的三级标题将项目链接与章节复制按钮分开，目录仅提取标题文字，避免链接嵌套。评分信息由 MDX 渲染层识别，保留源文与锚点。

长文采用中性灰阶，标题与段首强调使用字重，章节上方留白大于下方。正文默认 1.8 倍行高，阅读栏上限 40rem。正文链接用低饱和蓝和常驻细下划线。代码语法高亮、用户划线与交互状态各自独立。

- [WCAG 2.2 色彩使用](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) 和 [最低对比度](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) 用于检查链接识别和普通文字 4.5∶1 的对比度。
- [USWDS 排版](https://designsystem.digital.gov/components/typography/) 和 [GOV.UK 链接](https://design-system.service.gov.uk/styles/links/) 提供间距与链接样式参考。
- [WCAG 视觉呈现](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html) 的 AAA 条款涉及用户可调的行宽等条件。本站参考其 CJK 每行约 40 字的目标选择默认栏宽。
