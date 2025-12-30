# 拼音语义映射库 (BizCode Map)

这是一个现代化、优雅的静态 Web 应用，用于记录和检索拼音缩写与中文语义的对应关系。

## 功能特点

- **快速检索**: 输入拼音或中文即可实时过滤结果。
- **本地存储**: 数据安全保存于浏览器 LocalStorage，刷新或重启依然存在。
- **批量操作**: 支持单条添加和批量添加模式。
- **数据管理**: 支持 JSON 数据的导出备份，以及追加导入或全量覆盖导入。
- **现代设计**: 采用玻璃拟态 (Glassmorphism) 设计风格，流畅的动画体验。

## 部署 (Vercel)

本项目完全兼容 Vercel 静态部署。

1. 将代码推送到 GitHub/GitLab。
2. 在 Vercel 导入此项目。
3. Framework Preset 选择 **Vite** (通常会自动检测)。
4. 点击 **Deploy** 即可。

## 本地开发

```bash
npm install
npm run dev
```

构建生产版本：

```bash
npm run build
```

## 数据格式

导出/导入的 JSON 格式如下：

```json
[
  {
    "id": "uuid...",
    "pinyin": "sys",
    "chinese": "系统",
    "createdAt": 1709123456789
  }
]
```
