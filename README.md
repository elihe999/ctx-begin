# Murphy Data Openness

基于 TypeScript + Vite + CRXJS 的 Chrome 扩展空白项目（Manifest V3）。

## 项目结构

```text
├── manifest.config.ts   # Manifest 配置
├── vite.config.ts       # Vite 构建配置
├── src/
│   ├── background.ts    # Background Service Worker
│   ├── popup/           # 扩展弹窗
│   ├── sidepanel/       # 侧边栏
│   ├── content/         # Content Script
│   └── options/         # 设置页
└── public/icons/        # 扩展图标
```

## 开发

```bash
# 安装依赖
npm install

# 开发模式（支持 HMR）
npm run dev

# 生产构建
npm run build
```

## 加载扩展

1. 运行 `npm run dev` 或 `npm run build`
2. 打开 Chrome，访问 `chrome://extensions`
3. 开启右上角「开发者模式」
4. 点击「加载已解压的扩展程序」，选择项目根目录下的 `dist/` 文件夹

## 模块说明

| 模块 | 路径 | 说明 |
|------|------|------|
| Popup | `src/popup/` | 点击扩展图标打开的弹窗 |
| Side Panel | `src/sidepanel/` | 浏览器右侧侧边栏 |
| Background | `src/background.ts` | 后台 Service Worker |
| Content Script | `src/content/` | 注入到网页的脚本 |
| Options | `src/options/` | 扩展设置页 |

## 调试

- **Popup**：右键扩展图标 → 检查弹出内容
- **Side Panel**：Popup 中点击「打开侧边栏」，或 Chrome 工具栏侧边栏图标 → 选择本扩展 → 右键检查
- **Background**：扩展详情页 → Service Worker → 检查
- **Content Script**：在目标页面 F12 控制台查看日志
- **Options**：扩展详情页 → 扩展程序选项
