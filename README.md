# 云商后台 · 电商后台管理系统

一个完整的前端作品集项目：Vue 3 + Pinia + Vue Router 构建的电商后台管理面板。展示 **B 端业务能力**：登录鉴权、表格增删改查、表单校验、数据可视化。

🔗 **在线演示**: https://chaiwei-art.github.io/admin-dashboard/（演示账号 `admin` / `123456`）

---

## 技术栈

- **Vue 3**（`<script setup>`）
- **Pinia** 状态管理（用户登录态 + 商品数据）
- **Vue Router**（懒加载 + 登录守卫 + hash 路由）
- **Chart.js** 数据可视化（折线图 + 环形图）
- **teng-ui**：项目**自研组件库**（GButton / GInput / GTag / GMessage 直接落地使用）

## 功能清单

| 模块 | 功能 |
|---|---|
| 登录页 | 表单校验、loading 态、登录态持久化（localStorage）、登录后回跳原页面 |
| 路由守卫 | 未登录访问后台 → 强制跳转登录页；已登录访问登录页 → 跳回仪表盘 |
| 仪表盘 | 统计卡片（在售/销量/库存/订单）+ Chart.js 折线趋势图 + 品类环形图 |
| 商品管理 | 表格增删改查、关键字搜索、状态筛选、上/下架、分页 |
| 商品表单 | 新增/编辑复用同一页面，带完整表单校验（必填/长度/数字/整数） |
| 订单管理 | 订单搜索、状态筛选、确认收款 / 发货流转、状态标签 |

## 工程化亮点

- **UI 全部来自自研组件库 teng-ui**：验证了"组件库能真正落地到业务项目"
- **路由懒加载**：构建后每个页面独立 chunk（Dashboard / Goods / Orders 分离）
- **Pinia store 与视图分离**：数据逻辑集中在 `store/`，视图只管渲染与交互
- **hash 路由**：任意子路径部署无需服务器配置
- **mock 数据层**：`data/mock.js` 模拟真实接口（含延迟），后续可无缝替换为真实 API

## 运行方式

```bash
npm install
npm run dev      # 本地开发
npm run build    # 生产构建到 dist/
npm run preview  # 预览构建产物
```

## 目录结构

```
src/
├── layout/AdminLayout.vue  # 侧边栏 + 顶栏 + 内容区
├── router/index.js         # 路由 + 登录守卫
├── store/                  # Pinia：user.js（登录态）/ goods.js（商品数据）
├── data/mock.js            # 模拟数据 + 模拟接口
├── views/
│   ├── Login.vue           # 登录页
│   ├── Dashboard.vue       # 仪表盘（Chart.js 图表）
│   ├── GoodsList.vue       # 商品表格
│   ├── GoodsForm.vue       # 商品表单（增/改共用 + 校验）
│   └── Orders.vue          # 订单管理
└── components/StatCard.vue # 统计卡片
```

> 注：本仓库为**源码**展示。线上演示由 `npm run build` 产物部署至 `chaiwei-art/admin-dashboard` 仓库（GitHub Pages）。