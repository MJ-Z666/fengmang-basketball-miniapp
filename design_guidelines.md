# 锋芒篮球中心 - 设计指南

## 1. 品牌定位

- **应用名称**：锋芒篮球中心
- **设计风格**：运动感、力量感、简洁大气、专业竞技
- **目标用户**：青少年篮球学员、家长、篮球爱好者

## 2. 配色方案

### 主色板

| 用途 | 色值 | Tailwind 类名 |
|------|------|---------------|
| 主色（黑） | #1A1A1A | `bg-[#1A1A1A]` / `text-[#1A1A1A]` |
| 主题色（橙） | #FF6B00 | `bg-[#FF6B00]` / `text-[#FF6B00]` |
| 辅助灰 | #333333 | `bg-[#333333]` / `text-[#333333]` |
| 浅灰背景 | #F5F5F5 | `bg-gray-100` |

### 语义色

| 用途 | 色值 | Tailwind 类名 |
|------|------|---------------|
| 成功 | #10B981 | `bg-emerald-500` / `text-emerald-500` |
| 警告 | #F59E0B | `bg-amber-500` / `text-amber-500` |
| 错误 | #EF4444 | `bg-red-500` / `text-red-500` |

### 中性色

| 用途 | 色值 | Tailwind 类名 |
|------|------|---------------|
| 主文本 | #1A1A1A | `text-[#1A1A1A]` |
| 次文本 | #666666 | `text-gray-600` |
| 辅助文本 | #999999 | `text-gray-500` |
| 禁用文本 | #CCCCCC | `text-gray-400` |
| 边框线 | #E5E5E5 | `border-gray-200` |

## 3. 字体规范

| 层级 | Tailwind 类名 | 使用场景 |
|------|---------------|----------|
| H1 | `text-2xl font-bold` | 页面标题 |
| H2 | `text-xl font-semibold` | 区块标题 |
| H3 | `text-lg font-semibold` | 卡片标题 |
| Body | `text-base font-normal` | 正文内容 |
| Caption | `text-sm text-gray-500` | 辅助说明 |
| Small | `text-xs text-gray-400` | 标签、时间 |

## 4. 间距系统

| 用途 | Tailwind 类名 |
|------|---------------|
| 页面边距 | `p-4` (16px) |
| 卡片内边距 | `p-4` 或 `p-6` |
| 列表间距 | `gap-4` |
| 元素间距 | `gap-2` / `gap-3` |
| 卡片间距 | `gap-4` |

## 5. 组件使用原则

**组件选型约束**：通用 UI 组件优先使用 `@/components/ui/*`

| 场景 | 优先组件 | 禁止做法 |
|------|----------|----------|
| 按钮 | `Button` (`@/components/ui/button`) | View/Text 手搓按钮 |
| 输入框 | `Input` (`@/components/ui/input`) | 原生 Input 无包裹 |
| 多行输入 | `Textarea` (`@/components/ui/textarea`) | View 手搓 |
| 卡片 | `Card` (`@/components/ui/card`) | View 拼凑卡片 |
| 弹窗 | `Dialog` (`@/components/ui/dialog`) | 自定义弹层 |
| 标签 | `Badge` (`@/components/ui/badge`) | View/Text 手搓标签 |
| 标签页 | `Tabs` (`@/components/ui/tabs`) | 自定义切换 |
| 加载态 | `Skeleton` (`@/components/ui/skeleton`) | 灰块假 UI |
| 提示 | `Toast` (`@/components/ui/toast`) | 手写提示框 |
| 分割 | `Separator` (`@/components/ui/separator`) | 手写边框线 |

**页面组件选型**：创建页面前先判断需要哪些 UI 单元，优先复用组件库

## 6. 导航结构

### TabBar 配置

| Tab | 页面路径 | 图标 |
|------|----------|------|
| 首页 | `pages/index/index` | House |
| 场馆 | `pages/venue/index` | Building2 |
| 视频 | `pages/video/index` | Video |
| 我的 | `pages/profile/index` | User |

### 页面跳转规范

- TabBar 页面切换：`Taro.switchTab()`
- 普通页面跳转：`Taro.navigateTo()`
- 返回上一页：`Taro.navigateBack()`

## 7. 容器样式

| 容器类型 | Tailwind 类名 |
|----------|---------------|
| 页面容器 | `min-h-screen bg-[#1A1A1A]` |
| 内容区域 | `bg-white rounded-xl p-4` |
| 卡片 | `bg-white rounded-lg shadow-sm p-4` |
| 深色卡片 | `bg-[#333333] rounded-lg p-4` |

## 8. 状态展示原则

| 状态 | 组件 | 样式 |
|------|------|------|
| 空状态 | `Card` + 图标 | 居中布局，灰色提示 |
| 加载态 | `Skeleton` | 保持布局骨架 |
| 错误态 | `Alert` | 橙色边框，错误图标 |

## 9. 小程序约束

- **包体积**：图片视频使用 TOS 对象存储，不打包进小程序
- **TabBar 图标**：仅 TabBar 图标放在 `src/assets/tabbar/`，使用 PNG 格式
- **性能优化**：轮播图不超过 5 张，列表分页加载