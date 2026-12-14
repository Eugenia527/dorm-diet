# 宿舍减脂餐搭配 🍳

一个像素画风格的宿舍减脂餐搭配平台，软件工程课程作业。

## 功能

- 选工具（电煮锅 / 电饭煲 / 燃气灶 / 啥也没有）→ 选有无冰箱 → 选食材（悬停/长按看储存、卡路里、好处）
- 「搭配一下」根据所选食材自由组合出所有能做的菜，按营养均衡度排序
- 多选菜品 → 烹饪动画 → 成品展示 → 计入今日热量（可视化进度条）
- **注册登录 + 立体小书记录本**：记录和分析每天吃的东西

## 技术栈

- React 18 + Vite（前端，部署在 GitHub Pages）
- Supabase（后端：注册登录 + 数据库）

## 运行

```bash
npm install
npm run dev
```

打包部署：

```bash
npm run build
npm run deploy
```

## 后端配置（Supabase）

1. 去 [supabase.com](https://supabase.com) 免费注册，新建一个项目
2. 项目左侧 **Project Settings → API** 里找到两个值：
   - `Project URL`（形如 `https://xxxx.supabase.co`）
   - `anon public` key（很长一串）
3. 把它们填到 `src/config.js` 里
4. 在 **SQL Editor** 里粘贴运行 `src/data/schema.sql`，创建饮食记录表
5. 建议在 **Authentication → Providers → Email** 里关掉 `Confirm email`（否则注册后要去邮箱点确认链接）
6. 重新 `npm run build && npm run deploy`

> 没填配置时，网站会自动进入「游客模式」（记录存在浏览器 localStorage 里），方便先演示。

## 目录结构

```
src/
├─ config.js        # Supabase 密钥（需要你填）
├─ lib/
│  ├─ supabase.js   # Supabase 客户端
│  └─ records.js    # 记录读写（已登录写云，游客写本地）
├─ data/            # 食材、营养、菜名、生成器、建表 SQL
├─ components/      # 页面组件（登录、搭配、烹饪、立体书记录本）
├─ App.jsx          # 主流程
└─ index.css        # 像素风样式
```
