个人作品集网站 开发计划

Dec 18, 2026 · @smallhan

项目概览

这是一个个人作品集网站加私人管理后台，目的是丰富刚毕业 Diploma in IT 的 resume，同时它本身就是一个能在面试时讲解的 full-stack 项目。

- 公开前台：雇主和面试官看到的网站，包含 Home、Projects、About Me、Contact。
- 私人后台（/admin）：只有你能登录，用来新增、编辑、删除项目，上传图片，控制发布状态。
- 开发方式：用 Claude Code 小步生成，每个阶段结束都 commit 并 push 到 GitHub，部署放在最后一个阶段。
- 成功标准：网站上线可访问、手机版正常、后台只有你能进、README 完整，并且你能讲清楚每个重要功能是怎么做的。

时间是估计值：按每天 2 到 3 小时计算，全部阶段约 5 到 6 周，可以按自己的进度调整。

技术栈

全程只需要 TypeScript 加基础 SQL 两样技能，不用另外学后端语言。

| 层面 | 工具 | 作用 |
| 前端框架 | React，用 Next.js 框架 | 做页面和路由，前台和 /admin 放在同一个项目，也能写服务器端逻辑 |
| 语言 | TypeScript | 比 JavaScript 多了类型检查，减少错误，也让 Claude Code 生成的代码更稳 |
| 样式 | Tailwind CSS | 直接在元素上写样式，做响应式（手机版）很快 |
| 后端和数据库 | Supabase | 提供 PostgreSQL 数据库、登录（Auth）、图片存储（Storage），不用自己写后端服务器 |
| 版本管理 | Git 和 GitHub | 保存代码历史，每阶段 push 一次，之后接自动检查（CI） |
| 部署 | Vercel 加自己的域名 | 最后阶段才做，把网站放到线上 |
| 开发工具 | Claude Code | 辅助生成代码，你负责读懂、修改和验证 |

网站结构与功能清单

前台有 5 种页面，后台有 3 种页面。About Me 的内容先写死在代码里，等后台稳定后再考虑做成可编辑。

| 路径 | 页面 | 内容与功能 |
| / | Home | 一句话自我介绍、3 个左右精选项目卡片、联系入口按钮 |
| /projects | 项目列表 | 所有已发布项目的卡片，可按技术标签筛选 |
| /projects/[slug] | 项目详情 | 封面和截图、简介、技术栈标签、GitHub 和 Demo 链接、遇到的问题与解决方法 |
| /about | About Me | 详细版 resume：教育、技能、经验、证书，附 PDF resume 下载按钮 |
| /contact | Contact | Email、LinkedIn、GitHub 链接，可选加简单的联系表单 |
| /admin/login | 后台登录 | 邮箱和密码登录，只有你的账号能通过 |
| /admin | 项目管理列表 | 看到所有项目（含草稿），可编辑、删除、切换发布状态和精选 |
| /admin/projects/new 和 /admin/projects/[id] | 新增与编辑项目 | 填写所有字段、上传封面图和截图、设置标签、调整排序 |

所有页面都要有的基本功能

- 顶部导航栏和底部页脚，手机版用折叠菜单
- 手机、平板、电脑三种尺寸都正常显示
- 404 页面和加载中的状态
- 清楚的页面标题和描述（SEO）

数据库设计

用 4 张表：项目、项目图片、标签、项目与标签的关联。具体字段可以让 Claude Code 帮你写成 SQL，你要能看懂每一行。

projects（项目）

| 字段 | 类型 | 说明 |
| id | uuid | 主键，自动生成 |
| title | text | 项目标题 |
| slug | text | 网址用的名称，例如 my-booking-app，不能重复 |
| summary | text | 一两句简介，列表卡片用 |
| description | text | 详细说明、遇到的问题与解决方法 |
| cover_image_url | text | 封面图网址 |
| github_url | text | GitHub 链接 |
| demo_url | text | 线上 Demo 链接 |
| is_featured | boolean | 是否精选，精选的会显示在 Home |
| status | text | draft 或 published |
| sort_order | integer | 排序数字 |
| created_at | timestamptz | 创建时间，自动生成 |

project_images（项目截图）

| 字段 | 类型 | 说明 |
| id | uuid | 主键 |
| project_id | uuid | 属于哪个项目，连到 projects.id，项目删除时一起删除 |
| image_url | text | 图片网址 |
| caption | text | 图片说明，可选 |
| sort_order | integer | 排序数字 |

tags（技术标签）和 project_tags（关联）

| 表 | 字段 | 说明 |
| tags | id、name | 例如 React、TypeScript、Supabase，name 不能重复 |
| project_tags | project_id、tag_id | 一个项目可以有多个标签，一个标签可以用在多个项目，所以需要这张关联表 |

权限规则（Row Level Security）

- 任何人可以读取 status 为 published 的项目，以及它们的图片和标签。
- 只有你的账号可以新增、修改、删除，也可以读取草稿。
- 图片存储桶：任何人可以读，只有你的账号可以上传和删除。

阶段总览

共 9 个阶段（0 到 8），每个阶段结束都要 commit 并 push 到 GitHub，部署放在最后的阶段 8。前一个阶段没达到完成标准，不进入下一个。

| 阶段 | 目标 | 预计时间 | 阶段结束时 push 的内容 |
| 0 | 准备与基础学习 | 5 到 7 天 | 空项目加 README 草稿和学习笔记 |
| 1 | 项目初始化和共用版面 | 1 到 2 天 | Next.js 项目、导航栏、页脚、基本样式 |
| 2 | 前台页面（写死数据） | 5 到 7 天 | Home、Projects、项目详情、About Me、Contact |
| 3 | Supabase 数据库和读取 | 3 到 4 天 | 建表 SQL、RLS 规则、前台改为读数据库 |
| 4 | 登录与后台保护 | 2 到 3 天 | 登录页、/admin 路由保护 |
| 5 | 后台项目管理和图片上传 | 5 到 7 天 | 增删改、标签、图片上传、发布和精选 |
| 6 | 打磨：SEO、响应式、性能 | 3 到 4 天 | 页面标题与描述、分享预览图、Lighthouse 改进 |
| 7 | 测试、自动检查和文档 | 3 到 4 天 | 基本测试、GitHub Actions、完整 README |
| 8 | 部署与上线检查 | 1 到 2 天 | 部署设定说明、域名、上线检查清单 |

各阶段详细步骤

每个阶段都用同一个循环：小步生成（一次只做一个功能）→ 要 Claude Code 逐行解释 → 自己手动改一个小地方确认看得懂 → 写 3 句学习笔记 → 跑检查 → commit 和 push。

提示词示例用中文写，Claude Code 看得懂；你可以按自己的情况修改。

阶段 0：准备与基础学习（5 到 7 天）

目标：装好工具、补上最低限度的知识、准备好内容，并把空项目第一次 push 到 GitHub。

任务清单

- [ ] 安装 Node.js（LTS 版本）、Git、VS Code、Claude Code
- [ ] 在 GitHub 新建 repo（名称例如 portfolio-website），先设为 Private
/*- [ ] 学 JavaScript：数组的 map 和 filter、对象、解构、async/await、fetch  
- [ ] 学 TypeScript：基本类型、interface、联合类型（例如 “draft” 或 “published”）
- [ ] 学 React：组件、props、useState、useEffect、列表渲染、条件渲染、表单
- [ ] 学 Next.js：App Router 的文件路由、动态路由、服务器组件和客户端组件的区别
- [ ] 准备 About Me 的内容：简介、教育、技能、经验、证书，以及 PDF 版 resume
- [ ] 准备 2 到 3 个已有项目：标题、简介、截图、技术栈、GitHub 链接
- [ ] 准备一张头像或个人照（可选）*/
- [ ] 写好 CLAUDE.md（见下方范本），放在项目根目录

学习资源：React 官方文档的 Learn 部分（react.dev）、Next.js 官方 Learn 课程（nextjs.org/learn）、TypeScript 官方 Handbook。先看官方的，遇到不懂再问 Claude Code。

CLAUDE.md 范本

# 项目：个人作品集网站

## 关于我
我是刚毕业的 Diploma in IT 学生，React 基础较弱。请用简单易懂的写法，重要部分加中文注释，不要用太花俏的写法。

## 技术栈
- Next.js（App Router）+ TypeScript + Tailwind CSS
- Supabase（PostgreSQL、Auth、Storage）
- 部署：Vercel（最后阶段才做）

## 规则
- 一次只做我要求的那一个功能，不要顺便改别的文件。
- 做完后列出改了哪些文件，并简单解释每个文件的作用。
- 不要把任何密钥写进代码，一律用环境变量，并更新 .env.example。
- 后台的每个写入操作都必须在服务器端检查登录身份。
- 新增依赖前先告诉我为什么需要。
- 完成后运行 lint、类型检查和 build，并告诉我结果。

给 Claude Code 的提示词示例

> 请读 CLAUDE.md。我想先学 Next.js 的文件路由。请用一个只有 3 个页面的小例子，逐步解释 app 文件夹里每个文件的作用，不要改动我的主项目。

自己要搞懂的点：为什么用 TypeScript；服务器组件和客户端组件的差别；环境变量为什么不能 push 到 GitHub。

完成标准：能不看资料说出 useState 和 props 的作用；CLAUDE.md 已写好；内容素材已整理成一个文件夹。

Git：

git init
git add .
git commit -m "chore: initial commit with CLAUDE.md and notes"
git branch -M main
git remote add origin <你的 repo 网址>
git push -u origin main

阶段 1：项目初始化和共用版面（1 到 2 天）

目标：建立 Next.js 项目，做出每个页面都会用到的导航栏、页脚和基本样式。

任务清单

- [ ] 用 create-next-app 建立项目，选择 TypeScript、Tailwind CSS、ESLint、App Router
- [ ] 确认 .gitignore 已包含 .env.local 和 node_modules
- [ ] 建立文件夹结构：components、lib、data、types
- [ ] 做 Navbar（Logo、Projects、About、Contact，手机版是折叠菜单）
- [ ] 做 Footer（社交链接、版权文字）
- [ ] 在 Tailwind 里定下配色（1 个主色加灰阶）和字体，全站统一
- [ ] 建立 .env.example（先放空的变量名，之后阶段会用到）

给 Claude Code 的提示词示例

> 请读 CLAUDE.md。帮我用 Next.js、TypeScript、Tailwind 建立项目的基本版面：一个 Navbar 和一个 Footer，放在 app/layout.tsx 里。Navbar 有 Home、Projects、About、Contact 四个链接，手机版用汉堡菜单。只做这个，不要做其他页面。做完后逐个文件解释。

自己要搞懂的点：layout.tsx 为什么会包住所有页面；Tailwind 的 md: 和 lg: 前缀怎么做响应式；汉堡菜单的开关状态用 useState 怎么控制。

完成标准：npm run dev 可以打开；把浏览器缩到 375px 宽，菜单正常；npm run lint 和 npm run build 都通过。

Git：git add . → git commit -m "feat: add project setup, navbar and footer" → git push

阶段 2：前台页面，先用写死的数据（5 到 7 天）

目标：完成所有公开页面，项目资料先放在代码里的一个文件，不碰数据库。

任务清单

- [ ] 在 types 里定义 Project 类型（title、slug、summary、description、coverImage、tags、githubUrl、demoUrl、isFeatured）
- [ ] 在 data/projects.ts 放 2 到 3 个你的真实项目
- [ ] 做 ProjectCard 和 TagBadge 组件
- [ ] 做 Home：简介区块、精选项目、联系按钮
- [ ] 做 /projects：项目卡片网格，加标签筛选（这部分需要客户端组件）
- [ ] 做 /projects/[slug]：项目详情，找不到时显示 404
- [ ] 做 /about：教育、技能、经验、证书，加 PDF resume 下载按钮
- [ ] 做 /contact：Email、LinkedIn、GitHub 链接
- [ ] 加 not-found.tsx 和 loading.tsx
- [ ] 用手机和电脑两种尺寸逐页检查

给 Claude Code 的提示词示例

> 请读 CLAUDE.md。现在做 /projects 页面：从 data/projects.ts 读取项目，用 ProjectCard 以网格显示，手机 1 列、平板 2 列、电脑 3 列。先只做列表，标签筛选之后再做。完成后解释每个文件。

自己要搞懂的点：动态路由 [slug] 怎么拿到网址里的参数；为什么筛选功能需要 “use client”；一个类型（type）怎么让数据格式统一。

完成标准：所有页面都能打开且没有控制台报错；375px、768px、1280px 三种宽度都正常；npm run lint、类型检查、build 都通过。

Git：git commit -m "feat: add public pages with static project data" → git push

阶段 3：Supabase 数据库和读取（3 到 4 天）

目标：建好数据库表和权限规则，把前台的项目资料从写死的文件改成从数据库读取。

任务清单

- [ ] 注册 Supabase，新建项目，把数据库密码存进密码管理器
- [ ] 在 SQL Editor 建立 projects、project_images、tags、project_tags 四张表（字段见数据库设计）
- [ ] 开启每张表的 Row Level Security，并写读取规则：任何人只能读 published 的项目
- [ ] 把 SQL 存成文件放进 supabase/migrations 文件夹并 commit，这样别人看得到你的数据库设计
- [ ] 安装 @supabase/supabase-js 和 @supabase/ssr
- [ ] 在 .env.local 放 Supabase 网址和公开 key（面板里叫 anon key 或 publishable key），同步更新 .env.example（只写变量名）
- [ ] 在 lib/supabase 建立浏览器端和服务器端两个连接文件
- [ ] 把 data/projects.ts 的资料手动输入数据库作为种子数据
- [ ] 前台页面改成用服务器组件读取数据库
- [ ] 保留一份旧的写死数据备份在笔记里，方便对照

给 Claude Code 的提示词示例

> 请读 CLAUDE.md。我已经在 Supabase 建好表。请帮我建立 lib/supabase/server.ts，并把 /projects 页面改成从 projects 表读取 status 为 published 的项目，按 sort_order 排序。解释 select 的每个参数，并说明为什么这里不会泄露任何密钥。

自己要搞懂的点：RLS 是什么、为什么必须开；公开 key 和 service role key 的差别（后者绝对不能放进前端代码或 GitHub）；数据是怎么从数据库流到页面上的。

完成标准：前台显示的是数据库的数据；把一个项目改成 draft 后前台看不到；用未登录身份尝试写入数据库会被拒绝；GitHub 上搜不到任何密钥。

Git：git commit -m "feat: add Supabase schema, RLS policies and read projects from database" → git push

阶段 4：登录与后台保护（2 到 3 天）

目标：做出只有你能进入的 /admin，并且保护在服务器端和数据库两层都生效。

任务清单

- [ ] 在 Supabase Auth 启用 Email 登录，并在面板里手动建立你自己的账号
- [ ] 在 Supabase Auth 设置里关闭公开注册，这样别人无法自己建账号
- [ ] 做 /admin/login 页面（邮箱、密码、错误提示、登录中状态）
- [ ] 做登出按钮
- [ ] 用 Next.js 的 middleware 机制让没登录的人访问 /admin 时被转到登录页（请 Claude Code 按你安装的 Next.js 版本的官方做法实现，并标明版本）
- [ ] 在 /admin 的 layout 里再检查一次登录身份（服务器端）
- [ ] 写 RLS 写入规则：只有你的账号能新增、修改、删除，也能读取草稿
- [ ] 检查登录页没有暴露账号是否存在等多余信息

给 Claude Code 的提示词示例

> 请读 CLAUDE.md。请用 Supabase Auth 做 /admin/login 页面和 /admin 的路由保护。要求：未登录访问 /admin 会被转到登录页；/admin 的 layout 在服务器端再检查一次登录；不要只靠隐藏按钮。完成后画出（用文字）登录流程：浏览器、Next.js、Supabase 之间每一步发生什么。

自己要搞懂的点：登录后浏览器保存了什么（session 或 token，放在 cookie 里）；为什么要两层保护（路由加数据库 RLS）；只在前端隐藏页面为什么不安全。

完成标准：未登录访问 /admin 被转走；登录后能进入；登出后再进入又被转走；在浏览器控制台直接尝试写入数据库会被拒绝。

Git：git commit -m "feat: add admin login and route protection" → git push

阶段 5：后台项目管理和图片上传（5 到 7 天）

目标：在后台完成项目的新增、编辑、删除、图片上传、标签、发布和精选，这是整个项目最核心的部分。

任务清单

- [ ] 做 /admin 项目列表：显示标题、状态、是否精选、更新时间，每行有编辑和删除按钮
- [ ] 做新增和编辑表单：标题、slug、简介、详细说明、GitHub 链接、Demo 链接、状态、精选、排序
- [ ] slug 从标题自动生成，并检查不能重复
- [ ] 表单验证（必填、链接格式、长度），验证在服务器端也要做一次
- [ ] 在 Supabase Storage 建立 project-images 存储桶，设为公开读取，写入只有你的账号
- [ ] 做封面图上传：限制 jpg、png、webp，大小上限例如 2MB，上传前在浏览器里压缩
- [ ] 做多张截图上传，可以删除和调整顺序（先用数字排序，拖拽之后再考虑）
- [ ] 做标签选择：从现有标签选，也能新增标签
- [ ] 删除项目前要有确认提示，并同时删除它的图片文件
- [ ] 每次修改后刷新前台的缓存（Next.js 的 revalidatePath），让前台立刻看到变化
- [ ] 所有写入操作都用服务器端的 Server Action 或 API，并在开头检查登录身份

给 Claude Code 的提示词示例

> 请读 CLAUDE.md。先只做"新增项目"表单：包含标题、slug、简介、状态。用 Server Action 写入 projects 表，开头必须检查登录，并用 zod 在服务器端验证。成功后转回 /admin 列表。图片上传、标签和编辑之后分开做。完成后逐行解释 Server Action。

建议的功能顺序：新增（无图片）→ 编辑 → 删除 → 封面图上传 → 多张截图 → 标签 → 发布与精选切换 → 排序。

自己要搞懂的点：Server Action 是什么、为什么在服务器上运行；为什么要同时在前端和服务器端验证；图片上传后数据库里存的是什么（网址，不是图片本身）；为什么要限制文件类型和大小。

完成标准：不碰代码，只用后台就能新增一个完整项目并在前台看到；上传非图片文件或超大文件会被拒绝；删除项目后图片也一起删除；未登录无法调用任何写入功能。

Git：可以在这个阶段中间多 commit 几次（每个功能一次），阶段结束 push：git commit -m "feat: add admin project management and image upload" → git push

阶段 6：打磨，SEO、响应式、性能（3 到 4 天）

目标：让网站在搜索、分享预览、手机和速度上都达到专业水准。

任务清单

- [ ] 每个页面设置标题和描述（Next.js 的 metadata），项目详情页用 generateMetadata 按项目内容生成
- [ ] 设置分享预览图（Open Graph 图片），用 LinkedIn 的 Post Inspector 或类似工具测试
- [ ] 加 favicon、sitemap.xml、robots.txt
- [ ] 所有图片改用 next/image，并写 alt 文字
- [ ] 检查颜色对比、键盘可以操作所有按钮和链接、表单有标签文字
- [ ] 加 error.tsx（出错页）、空状态（还没有项目时的显示）、加载状态
- [ ] 跑 Lighthouse（手机模式），把 Performance、Accessibility、Best Practices、SEO 都改到 90 分以上，这是目标值，不是保证
- [ ] 用真实手机打开本地网站检查（同一个 Wi-Fi 下用电脑的网址）
- [ ] 内容校对：错字、日期、链接是否都能打开

给 Claude Code 的提示词示例

> 请读 CLAUDE.md。请为所有公开页面加上 metadata，项目详情页用 generateMetadata 从数据库读取标题和封面图作为分享预览。再列出这个项目目前 Lighthouse 可能扣分的地方，让我逐个确认后再改。

自己要搞懂的点：metadata 怎么影响搜索结果和分享卡片；next/image 为什么能让网站更快；Lighthouse 每个分数代表什么。

完成标准：Lighthouse 四项分数记录在笔记里（改之前和改之后各一份）；分享链接时预览图正常；键盘可以完整操作全站。

Git：git commit -m "feat: add SEO metadata, accessibility and performance improvements" → git push

阶段 7：测试、自动检查和文档（3 到 4 天）

目标：加上基本测试和 GitHub Actions 自动检查，并写出一份能让面试官快速看懂项目的 README。

任务清单

- [ ] 安装测试工具（例如 Vitest），为小而重要的函数写测试：slug 生成、表单验证规则
- [ ] 可选：用 Playwright 写 1 个简单的端到端测试（打开首页、进入一个项目）
- [ ] 写 GitHub Actions 流程：每次 push 和 pull request 自动执行安装、lint、类型检查、测试、build
- [ ] 在 README 放上 CI 状态徽章
- [ ] 检查整个 Git 历史有没有出现过密钥（如果有，先换掉那个密钥，再处理历史）
- [ ] 写 README，包含下方的章节
- [ ] 整理学习笔记，挑出面试要讲的 3 个重点，各写一页

README 章节

1. 项目简介和线上网址（阶段 8 之后补上）
2. 截图：前台首页、项目详情页、后台列表和表单
3. 功能列表
4. 技术栈和选择原因
5. 架构说明：数据怎么从 Supabase 经 Next.js 到页面，附一张简单的流程图
6. 数据库设计和 RLS 规则
7. 安全做法：路由保护、服务器端验证、密钥管理、图片上传限制
8. 本地运行方式：安装、环境变量（对照 .env.example）、启动命令
9. 遇到的问题和解决方法
10. 已知限制和之后的改进

给 Claude Code 的提示词示例

> 请读 CLAUDE.md。请为 lib 里的 slug 生成函数和项目表单验证写 Vitest 测试，覆盖正常、空值、特殊字符三种情况。然后写 .github/workflows/ci.yml，在 push 和 pull request 时跑 lint、类型检查、测试和 build。解释每一行。

自己要搞懂的点：CI 是什么、为什么能在你犯错时提早发现；测试应该测什么、不该测什么；README 为什么是面试官第一眼看的东西。

完成标准：GitHub 的 Actions 页面显示绿色通过；README 完整；故意改坏一个测试时 CI 会变红（验证 CI 真的有用）。

Git：git commit -m "test: add tests and CI; docs: write README" → git push

阶段 8：部署与上线检查（1 到 2 天）

目标：把网站放到线上，绑定自己的域名，并确认线上环境的每个功能都正常。

任务清单

- [ ] 在 Vercel 用 GitHub 账号登录，导入这个 repo
- [ ] 在 Vercel 的环境变量设定页填入 Supabase 的网址和公开 key（和 .env.local 同名，不要用 service role key，除非你的代码确实需要，并且只放在服务器端变量）
- [ ] 第一次部署，用 Vercel 给的临时网址测试
- [ ] 到 Supabase 的 Auth 设定，把 Site URL 和允许的转址网址改成线上网址
- [ ] 向域名注册商购买域名，在 Vercel 加入域名并照指示设 DNS；HTTPS 证书由 Vercel 自动处理
- [ ] 用线上网址完整测试：所有前台页面、登录、新增项目、上传图片、编辑、删除
- [ ] 用真实手机再测一次，包括流量网络
- [ ] 在线上网址重跑 Lighthouse
- [ ] 测试分享链接的预览图（LinkedIn、WhatsApp）
- [ ] 到 Supabase 官方文档确认免费项目的暂停规定，并设定提醒：面试前和投简历前先打开网站确认正常
- [ ] 导出一份数据库备份，存在电脑和私人位置
- [ ] 在 README 补上线上网址，把链接放进 resume、LinkedIn 和 GitHub 个人简介
- [ ] 决定 GitHub repo 是否改为 Public（公开前先再检查一次有没有密钥）

给 Claude Code 的提示词示例

> 请读 CLAUDE.md。我要部署到 Vercel。请列出部署前需要检查的项目：环境变量、Supabase 的 Auth 转址设定、next.config 里的图片网址设定。不要改任何文件，只给我清单，我逐项确认。

自己要搞懂的点：环境变量在本地和 Vercel 分别放在哪里；为什么 Supabase 要设定 Site URL；Vercel 怎么在你 push 到 main 时自动重新部署。

完成标准：网站在自己的域名下可以访问；后台在线上能正常登录和上传；所有检查清单都勾完。

Git：git commit -m "docs: add production URL and deployment notes" → git push。从此每次 push 到 main，Vercel 都会自动部署。

Git 与 GitHub 工作流

每个阶段 push 一次，让 GitHub 上的 commit 记录清楚显示你的进度，面试官也看得到你是一步一步做的。

- 分支：一个人做的作品集，直接在 main 分支做也可以。想多学一点，就每个阶段开一个分支（例如 phase-3-database），做完开 pull request 合并进 main，让 CI 在合并前检查。
- commit 的频率：每完成一个小功能就 commit 一次，不要攒到阶段结束才一次提交。阶段结束才 push。
- commit 信息格式：用 feat（新功能）、fix（修错）、docs（文档）、test（测试）、chore（杂项）加冒号开头，例如 feat: add project card component。
- 每次 commit 前：运行 lint、类型检查和 build；用 git status 和 git diff 看一遍要提交的内容，确认没有 .env 文件和密钥。
- 阶段完成时：push 后在 GitHub 打开 repo，确认文件和 commit 都在；可以打一个 tag，例如 v0.3-database，方便之后回到那个阶段。
- 出错时：不要乱用 git reset --hard，先问 Claude Code 解释现状，再决定怎么回退。

安全清单

每个阶段结束时检查相关项目，上线前整份再检查一次。

- [ ] .env.local 在 .gitignore 里，GitHub 上看不到任何密钥
- [ ] 只有公开 key 出现在前端，service role key 从未出现在前端代码、GitHub 或截图里
- [ ] 每张表都开启了 RLS，并且测试过未登录写入会被拒绝
- [ ] 公开注册已关闭，只有你的账号能登录
- [ ] /admin 在路由和服务器端都检查登录，每个写入操作开头都检查身份
- [ ] 表单在服务器端验证，不只在浏览器验证
- [ ] 图片上传限制类型和大小，存储桶写入权限只给你的账号
- [ ] 用户输入显示在页面前不会被当作 HTML 执行（React 默认会转义，不要用 dangerouslySetInnerHTML）
- [ ] 登录错误信息不透露账号是否存在
- [ ] 依赖定期更新，留意 npm audit 的严重警告
- [ ] 上线后换掉任何曾经出现在聊天、截图或 commit 里的密钥

风险与对策

| 风险 | 影响 | 对策 |
| 用 Claude Code 生成但自己看不懂 | 面试答不出来，项目反而扣分 | 小步生成、要求逐行解释、每个功能自己改一次、写学习笔记、每阶段挑 3 个重点能讲清楚 |
| Supabase 免费项目长时间没活动可能被暂停（具体规定请查官方文档） | 面试官打开时网站出错 | 投简历和面试前先打开网站确认；前台尽量不依赖实时查询；必要时到 Supabase 面板恢复项目 |
| 依赖第三方服务，规则或价格可能改变 | 网站受影响 | 定期导出数据库备份；数据库连接集中在 lib/supabase，以后要换只改少数文件 |
| 密钥泄露到 GitHub | 数据被别人读写 | .gitignore、.env.example、commit 前看 git diff；一旦泄露立刻在 Supabase 面板换掉密钥 |
| 阶段拖太久做不完 | 项目一直不能放进 resume | 阶段 2 完成后已有可展示的前台；阶段 5 的排序拖拽、可编辑 About Me 都属于以后再做 |
| 范围越做越大 | 永远做不完 | 只做本计划列出的功能，新点子记在 README 的"之后的改进" |

面试时要能讲清楚的重点

面试官常问"这个怎么做的"和"为什么这样做"。下面 5 个重点，每个都准备一段 1 分钟的讲法。

1. 登录和后台怎么保护：路由检查、服务器端检查身份、数据库 RLS 三层；为什么只隐藏按钮不安全。
2. 数据怎么从数据库流到页面：Supabase 表 → 服务器组件读取 → 页面渲染；改了数据后怎么刷新前台。
3. 图片上传怎么处理：类型和大小限制、上传前压缩、存储桶权限、数据库只存网址。
4. 为什么选这套技术栈：Next.js 一个项目做前台和后台；Supabase 省去自己写登录和存储，并且用的是通用的 SQL；以及你知道的取舍（依赖第三方、免费方案限制）。
5. 你遇到的一个真实问题和怎么解决：从学习笔记挑一个有细节的，例如某个 RLS 规则一开始写错导致读不到数据。

诚实又加分的说法

> 我用 Claude Code 辅助开发，但每个功能我都会先理解再整合。比如登录保护，我知道为什么必须在服务器端验证，也知道数据库的 RLS 是第二道防线。

前提是你真的能讲得出来，所以每个阶段的学习笔记不要省。

还没决定的事与下一步

还没决定

- 你想走的职业方向（web 开发、IT support、网络、数据、网络安全等），这决定 Home 的自我介绍怎么写，以及精选项目放哪几个。
- 你已经有哪些项目可以放进去（阶段 0 需要它们的截图和介绍）。
- 网站语言：只做英文，还是中英双语（建议先只做英文，因为雇主多数看英文 resume）。
- GitHub repo 最后是否公开。

下一步

- [ ] 完成阶段 0 的工具安装和 GitHub repo 建立
- [ ] 把上面的 CLAUDE.md 范本存进项目，按你的情况修改
- [ ] 回来告诉我上面还没决定的事，我帮你把 About Me 和 Home 的文案结构定下来
- [ ] 开始阶段 1 时，把对应的提示词交给 Claude Code，做完一个阶段就回来对照完成标准
