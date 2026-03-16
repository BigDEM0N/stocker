# React 前端工程最佳实践指南

## 概述

本指南定义了项目中 React 开发风格和模块管理的最佳实践，确保代码质量、可维护性和团队协作一致性。

## 组件开发规范

### 命名约定
- **组件文件**: PascalCase，如 `UserProfile.js`
- **组件名**: PascalCase，与文件名一致
- **方法名**: camelCase，如 `handleSubmit`
- **常量**: UPPER_SNAKE_CASE，如 `MAX_RETRY_COUNT`
- **变量**: camelCase，如 `userData`

### 组件结构
```javascript
// 推荐结构
import React from 'react';
import { observer } from 'mobx-react';
import './ComponentName.scss';

const ComponentName = observer(() => {
  // 状态和逻辑
  const [state, setState] = useState(initialState);

  // 事件处理
  const handleEvent = () => {
    // 处理逻辑
  };

  // 渲染
  return (
    <div className="component-name">
      {/* JSX */}
    </div>
  );
});

export default ComponentName;
```

## 状态管理（MobX）

### Store 设计原则
- 使用 `makeAutoObservable` 自动绑定
- 将相关状态组织在同一个 store 中
- 避免在 store 中直接操作 DOM
- 使用 action 包装状态变更

```javascript
// store.js
import { makeAutoObservable } from 'mobx';

class AppStore {
  user = null;
  loading = false;

  constructor() {
    makeAutoObservable(this);
  }

  setUser(user) {
    this.user = user;
  }

  setLoading(loading) {
    this.loading = loading;
  }
}

export default new AppStore();
```

### 组件中使用状态
- 使用 `observer` 包装组件
- 避免在 render 中直接修改状态
- 使用 computed 派生状态

## 样式管理（Sass）

### 文件组织
- 每个组件对应一个 `.scss` 文件
- 使用 BEM 命名规范
- 避免全局样式污染

```scss
// ComponentName.scss
.component-name {
  &__header {
    // 样式
  }

  &__content {
    // 样式
  }
}
```

### 最佳实践
- 使用变量管理颜色、字体等
- 利用 Sass 嵌套和 mixin
- 保持样式模块化

## 模块管理

### 导入导出
- 使用 ES6 模块语法
- 优先使用具名导入
- 避免默认导入过多内容

```javascript
// 推荐
import { Button, Input } from 'antd';
import store from './store';

// 不推荐
import * as antd from 'antd';
```

### 文件结构
```
src/
├── components/     # 可复用组件
├── pages/         # 页面组件
├── stores/        # MobX stores
├── utils/         # 工具函数
├── styles/        # 全局样式
└── index.js       # 入口文件
```

## 性能优化

### React 优化
- 使用 `React.memo` 避免不必要的重渲染
- 合理使用 `useCallback` 和 `useMemo`
- 避免在 render 中创建函数

### MobX 优化
- 使用 `observer` 只在必要时重渲染
- 合理拆分 store 避免过度依赖

## 代码质量

### 代码风格
- 使用 2 空格缩进
- 行长度不超过 100 字符
- 使用有意义的变量名

### 错误处理
- 使用 try-catch 处理异步操作
- 提供用户友好的错误提示
- 记录错误日志

## 开发流程

### 提交规范
- 使用清晰的提交信息
- 遵循 `feat:`, `fix:`, `docs:` 等前缀
- 每次提交包含完整的功能

### 代码审查
- 确保代码符合上述规范
- 验证功能正确性
- 检查性能影响

## 工具配置

- **Webpack**: 已配置热重载和生产构建
- **Babel**: 支持最新 JS 特性
- **Sass**: 支持模块化和变量

遵循这些实践将确保项目代码的高质量和可维护性。如有特殊情况，可在项目管理中记录并更新此指南。