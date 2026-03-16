# Stoker

一个基于 React、MobX、Sass 和 Antd 的现代化前端项目，使用 Webpack 进行构建。

## 项目结构

```
stoker/
├── public/
│   └── index.html          # HTML 模板
├── src/
│   ├── pages/
│   │   └── Homepage.js      # 首页页面组件
│   ├── components/
│   │   ├── CardSlider.js    # 卡片组件
│   │   └── CardSlider.scss
│   ├── routes/
│   │   └── AppRoutes.js     # 路由配置
│   ├── App.js               # 应用主容器
│   ├── store.js             # MobX 状态管理
│   └── index.scss           # 全局样式
├── foundation/             # AI 编程基础文件夹
│   ├── skills/             # 技能库
│   │   ├── summary_skill.md                 # 总结复盘技能
│   │   ├── content_management_skill.md      # 内容管理技能
│   │   └── memory_management_skill.md       # 记忆管理技能
│   ├── memory/             # 记忆库
│   │   ├── short-term/     # 短期记忆（最近开发，1-4周）
│   │   └── long-term/      # 长期记忆（已验证知识）
│   ├── rules/              # 规则库（开发规范、指南）
│   └── problems/           # 问题库（已知问题、待解决）
├── webpack.config.js       # Webpack 配置
├── .babelrc                # Babel 配置
├── .ai-config.json         # AI 助手配置
├── AI_USAGE_GUIDE.md       # AI 助手使用指南
├── package.json            # 项目依赖和脚本
└── README.md               # 项目说明
```

## 技术栈

- **React 18**: 用户界面库
- **MobX 6**: 响应式状态管理
- **Sass**: CSS 预处理器
- **Antd 5**: 企业级 UI 组件库
- **Webpack 5**: 模块打包器
- **Babel**: JavaScript 编译器
- **包管理器**: 支持 pnpm / npm

## 基本操作

### 安装依赖

推荐使用 pnpm（如果未安装，可用 npm 替代）：

```bash
pnpm install
```

或使用 npm：

```bash
npm install
```

### 启动开发服务器

```bash
pnpm start
# 或
npm start
```

应用将在 `http://localhost:3000` 上运行，支持热重载。

### 构建生产版本

```bash
pnpm build
# 或
npm run build
```

构建产物将输出到 `dist/` 目录。

## 故障排除

### 权限问题

如果遇到 npm 权限错误，请设置缓存到用户目录：

```bash
npm config set cache "$env:USERPROFILE\.npm-cache"
```

然后重新安装依赖。

### Sass 警告

项目已更新到最新 sass-loader，警告已修复。如仍有问题，请确保 Node.js 和包版本兼容。

## 项目管理

项目采用知识管理系统，通过以下文件夹组织项目经验和规范：

- **foundation/skills/**: 技能库，记录开发技能、最佳实践和技术经验
- **foundation/memory/**: 记忆库，存放开发日志、决策记录和经验总结
- **foundation/rules/**: 规则库，包含开发规范、代码风格和项目指南
- **foundation/problems/**: 问题库，记录已知问题、bug 和待解决事项

### 总结复盘技能

项目内置"总结复盘"技能（详见 `foundation/skills/summary_skill.md`），每次开发完成后自动进行：
- 更新 memory：记录开发过程和经验
- 更新 problems：识别和记录问题
- 更新 skills：积累新技能和改进

建议在每次开发迭代结束后执行此技能，以持续改进项目质量。

### 内容管理技能

项目使用"内容管理"技能（详见 `foundation/skills/content_management_skill.md`）来组织知识库文件：
- 智能判断新内容应新建文件还是添加到现有文件
- 基于内容连贯性和主题相关性进行决策
- 维护文件结构的合理性和可维护性

### 记忆管理技能

项目使用"记忆管理"技能（详见 `foundation/skills/memory_management_skill.md`）来组织和沉淀知识：
- **短期记忆** (`foundation/memory/short-term/`): 最近的开发记录，周期 1-4 周
- **长期记忆** (`foundation/memory/long-term/`): 已验证的知识和最佳实践
- 定期审视和整合，将短期记忆转化为长期资产

### 开发规范

项目遵循 React 前端工程最佳实践（详见 `foundation/rules/react_best_practices.md`），包括：
- 组件开发规范
- MobX 状态管理最佳实践
- Sass 样式管理
- 模块组织原则
- 性能优化指南

## AI 助手配置

项目包含 `.ai-config.json` 配置文件，用于指导 AI 助手自动查找和应用知识库内容。

### 配置说明

```json
{
  "knowledgeBase": {
    "skills": { "autoApply": true, "triggers": ["开发", "实现"] },
    "rules": { "autoApply": true, "triggers": ["规范", "标准"] },
    "memory": { "autoApply": true, "triggers": ["经验", "历史"] },
    "problems": { "autoApply": true, "triggers": ["问题", "bug"] }
  },
  "autoMode": {
    "enabled": true,
    "preDevCheck": true,
    "postDevSummary": true
  }
}
```

### 自动模式使用

启用自动模式后，AI 助手会：

1. **开发前检查**：自动引用相关规则和技能
2. **开发中辅助**：根据关键词自动查找记忆和问题
3. **开发后总结**：自动执行总结复盘流程

### 手动触发

如果需要特定操作，可以明确指定：

```
请检查 foundation/rules/ 并应用相关技能来实现[功能]
```

### 自定义配置

你可以修改 `.ai-config.json` 来：
- 调整自动触发关键词
- 启用/禁用特定功能
- 自定义响应格式

## 许可证

ISC

享受编码的乐趣！ 🚀