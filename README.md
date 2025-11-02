# 个人导航站

一个简洁美观的个人导航站首页，支持 PC 和移动端响应式设计。

## 功能特点

- 🎨 现代化 UI 设计，深色主题
- 📱 完全响应式，支持 PC 和移动端
- ⚡ 数据存储在前端，无需后端
- 🔗 点击网站卡片在新标签页打开
- 🎯 简洁直观的用户界面

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动服务器

```bash
npm start
```

服务器将在 `http://localhost:3000` 启动

## 自定义网站

编辑 `public/app.js` 文件中的 `sitesData` 数组来添加或修改网站：

```javascript
const sitesData = [
    {
        name: '网站名称',
        url: 'https://example.com',
        icon: 'https://example.com/favicon.ico' // 可选
    },
    // 添加更多网站...
];
```

## 项目结构

```
HomePage/
├── server.js          # Express 服务器
├── package.json       # 项目配置
├── public/            # 静态文件目录
│   ├── index.html    # 主页面
│   ├── styles.css    # 样式文件
│   └── app.js        # JavaScript 逻辑和数据
└── README.md         # 说明文档
```

## 技术栈

- Node.js + Express - 服务器
- HTML5 + CSS3 - 前端结构
- JavaScript (ES6+) - 交互逻辑
