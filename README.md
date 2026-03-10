# Vue3 + Electron 应用程序

## 项目概述

这是一个基于 Vue3 和 Electron 框架开发的桌面应用程序项目，结合了现代前端技术与跨平台桌面应用能力，为用户提供流畅、原生的桌面应用体验。

项目采用 Vite 作为构建工具，TypeScript 作为开发语言，确保代码质量和开发效率。通过环境变量配置，实现了开发、测试、生产环境的无缝切换，提高了项目的可维护性和可扩展性。

## 主要特性与功能亮点

- **现代化技术栈**：Vue3 + TypeScript + Vite + Electron
- **跨平台兼容**：支持 Windows、macOS 和 Linux 操作系统
- **热更新开发**：开发过程中实时预览修改效果
- **环境变量管理**：通过 .env 文件实现不同环境的配置隔离
- **代码质量保障**：集成 ESLint 和 Prettier 确保代码规范
- **响应式设计**：适配不同屏幕尺寸的桌面设备
- **原生桌面能力**：访问系统资源和原生功能

## 快速开始指南

### 环境要求

- Node.js 16.0 或更高版本
- npm 7.0 或更高版本
- Git
- 操作系统：Windows 7+ / macOS 10.13+ / Linux

### 安装步骤

1. **克隆项目**

   ```bash
   git clone https://github.com/your-username/your-project.git
   cd your-project
   ```

2. **安装依赖**

   ```bash
   npm install
   ```

3. **安装 Electron**

   ```bash
   npm install --save-dev electron
   ```

4. **配置环境变量**

   项目根目录下已包含以下环境配置文件：
   - `.env` - 基础配置文件
   - `.env.development` - 开发环境配置
   - `.env.production` - 生产环境配置

   根据需要修改相应的配置值。

### 开发环境启动

1. **启动前端开发服务器**

   ```bash
   npm run dev
   ```

2. **启动 Electron 应用**

   在另一个终端中运行：

   ```bash
   npm run electron:dev
   ```

### 生产版本构建

1. **构建前端资源**

   ```bash
   npm run build
   ```

2. **构建 Electron 应用**

   ```bash
   npm run electron:build
   ```

   构建完成后，可执行文件将生成在 `dist-electron` 目录中。

## 技术栈说明

| 类别 | 技术/库 | 版本 | 用途 |
|------|---------|------|------|
| 前端框架 | Vue | ^3.5.13 | 构建用户界面 |
| 桌面应用框架 | Electron | - | 跨平台桌面应用 |
| 构建工具 | Vite | ^6.0.5 | 前端构建和开发服务器 |
| 开发语言 | TypeScript | ~5.6.2 | 类型安全的 JavaScript 超集 |
| 代码规范 | ESLint | - | 代码质量检查 |
| 代码格式化 | Prettier | - | 代码格式化 |
| 包管理器 | npm | - | 依赖管理 |

## 项目目录结构

```
├── src/                 # 源代码目录
│   ├── assets/          # 静态资源文件
│   ├── components/      # Vue 组件
│   ├── App.vue          # 根组件
│   ├── main.ts          # 前端入口文件
│   └── style.css        # 全局样式
├── public/              # 公共静态资源
├── electron/            # Electron 相关代码
│   ├── main.js          # Electron 主进程
│   └── preload.js       # 预加载脚本
├── .env                 # 基础环境配置
├── .env.development     # 开发环境配置
├── .env.production      # 生产环境配置
├── .gitignore           # Git 忽略文件
├── .prettierrc.cjs      # Prettier 配置
├── package.json         # 项目配置和依赖
├── tsconfig.json        # TypeScript 配置
├── tsconfig.node.json   # Node.js 环境 TypeScript 配置
├── vite.config.ts       # Vite 配置
└── README.md            # 项目说明文档
```

## 贡献指南

### 代码规范

- 遵循 ESLint 和 Prettier 配置
- 使用 TypeScript 类型定义
- 保持代码风格一致
- 编写清晰的注释

### 提交信息规范

使用以下格式提交代码：

```
<type>(<scope>): <description>

<body>

<footer>
```

其中：
- `type`：提交类型（feat, fix, docs, style, refactor, test, chore）
- `scope`：修改范围
- `description`：简短描述
- `body`：详细描述（可选）
- `footer`：关联的 issue 或 breaking changes（可选）

### PR 流程

1. Fork 项目仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'feat: Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 许可证信息

本项目采用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 联系方式

- **项目维护者**：Your Name
- **Email**：your.email@example.com
- **GitHub**：[your-username](https://github.com/your-username)

---

感谢您对本项目的关注和支持！