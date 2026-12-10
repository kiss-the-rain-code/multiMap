# GeoChat

GeoMind 前端主应用 —— 对地球提问，AI 帮你分析、帮你看见。

基于设计文档 [`geomind/design/DESIGN.md`](../../design/DESIGN.md)（Spatial Intelligence HUD）搭建的初始项目。

## 技术栈

- **Vue 3** + TypeScript + Vite
- **Cesium**：三维地球引擎（`vite-plugin-cesium` 处理资源与 `CESIUM_BASE_URL`）
- **Tailwind CSS**：设计系统颜色/字体令牌已写入 `tailwind.config.js`
- **Element Plus**：UI 组件（深色主题，`html.dark` + dark css-vars）
- **Pinia**：全局状态（Agent 状态、图层开关）

## 快速开始

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # 生产构建
npm run typecheck  # 类型检查
```

## 目录结构

```
src/
├── main.ts               # 入口：Vue + Pinia + Element Plus
├── App.vue               # 主布局（地球 + HUD 浮层）
├── style.css             # Tailwind 指令 + 基础样式 + Element Plus 覆写
├── stores/app.ts         # Pinia 状态
├── composables/globe/    # 地球逻辑：viewer 生命周期 / 图层管理 / 交互工具
└── components/
    ├── GlobeViewer.vue   # 三维地球容器（薄壳，逻辑在 composables）
    ├── TopHeader.vue     # 顶部 HUD（品牌 + Agent 状态 + 遥测）
    ├── MapControls.vue   # 右侧缩放/重置控制
    ├── ChatPanel.vue     # 左侧 AI 对话面板（会话 + 推理链路 + 指标 + 输入）
    ├── LayerPanel.vue    # 图层抽屉（Element Plus Drawer/Switch）
    └── StatusFooter.vue  # 底部遥测
```

## 说明

- 底图默认使用 CartoDB 暗色瓦片，可在 `GlobeViewer.vue` 切换为 Esri 卫星影像（均无需 token）。
- 无后端依赖，`npm run dev` 即可看到完整 3D 地球 + HUD 界面。
