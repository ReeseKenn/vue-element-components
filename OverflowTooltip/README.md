# OverflowTooltip

`OverflowTooltip` 是一个自适应宽度的单行文本溢出提示组件。文本能够完整展示时仅渲染普通文本；文本超出当前容器宽度时显示省略号，并在鼠标悬停后通过 Tooltip 展示完整内容。

组件不设置固定宽度，而是占满父容器的可用宽度。内部使用 `ResizeObserver` 监听实际渲染尺寸，因此适用于可拖拽列宽的表格：列宽变化后，组件会自动重新判断文本是否溢出。

## 适用场景

- 表格中的单号、名称、地址和备注等长文本
- 支持手动拖拽列宽的表格
- 弹性布局或响应式布局中的单行文本
- 仅在文本展示不全时才需要 Tooltip 的页面

## 依赖

- Vue 3
- Element Plus
- 浏览器 `ResizeObserver` API

不支持 `ResizeObserver` 的浏览器会自动降级为监听窗口尺寸变化。

## 基础用法

```vue
<template>
  <div class="text-container">
    <overflow-tooltip :content="orderNo" />
  </div>
</template>

<script>
import OverflowTooltip from '@/components/OverflowTooltip'

export default {
  components: { OverflowTooltip },
  data() {
    return {
      orderNo: '这是一个可能非常长的备货单或发货单号',
    }
  },
}
</script>

<style scoped>
.text-container {
  width: 100%;
  min-width: 0;
}
</style>
```

## 表格中使用

```vue
<el-table :data="tableData" border>
  <el-table-column label="备货单/发货单号" min-width="180">
    <template #default="scope">
      <overflow-tooltip :content="scope.row.shipmentSn" />
    </template>
  </el-table-column>
</el-table>
```

如果文本前面还有固定标签，外层需要使用允许子项收缩的 Flex 布局：

```vue
<span class="info-line">
  <span class="info-label">备货单/发货单号：</span>
  <overflow-tooltip :content="row.shipmentSn" />
</span>

<style scoped>
.info-line {
  display: inline-flex;
  width: 100%;
  min-width: 0;
}

.info-label {
  flex: none;
  font-weight: 600;
}
</style>
```

`min-width: 0` 很重要。Flex 子项默认可能不会缩小到内容宽度以下，缺少该属性时会导致文本撑开容器，组件也就无法正确检测溢出。

## Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `content` | `String \| Number` | `''` | 要展示的文本内容，`null` 和 `undefined` 按空字符串处理 |
| `placement` | `String` | `'top'` | Tooltip 出现位置，取值规则与 Element Plus `el-tooltip` 一致 |
| `showAfter` | `Number` | `200` | 鼠标悬停多少毫秒后显示 Tooltip |

## 工作原理

1. 文本元素使用 `width: 100%` 跟随父容器，不绑定固定像素宽度。
2. 使用 `white-space: nowrap`、`overflow: hidden` 和 `text-overflow: ellipsis` 实现单行省略。
3. 比较元素的 `scrollWidth` 与 `clientWidth` 判断内容是否溢出。
4. 只有发生溢出时才启用 `el-tooltip`。
5. `ResizeObserver` 监听文本元素尺寸，表格列宽被拖拽后会自动重新检测。
6. `content` 更新后通过 `nextTick` 等待 DOM 更新，再重新检测溢出状态。

## 迁移到个人组件库

推荐的独立项目结构：

```text
my-vue-components/
├─ packages/
│  └─ overflow-tooltip/
│     ├─ src/
│     │  └─ OverflowTooltip.vue
│     ├─ index.js
│     └─ README.md
├─ playground/
├─ package.json
└─ vite.config.js
```

组件导出文件示例：

```js
import OverflowTooltip from './src/OverflowTooltip.vue'

OverflowTooltip.install = (app) => {
  app.component(OverflowTooltip.name, OverflowTooltip)
}

export default OverflowTooltip
```

项目应将 `vue` 和 `element-plus` 声明为 `peerDependencies`，避免组件库重复打包宿主项目中的 Vue 和 Element Plus：

```json
{
  "peerDependencies": {
    "vue": "^3.3.0",
    "element-plus": "^2.0.0"
  }
}
```

## 注意事项

- 父容器必须具有可计算的可用宽度。
- 在 Flex 布局中，父容器和相关可收缩子项应设置 `min-width: 0`。
- 当前组件按单行文本设计；如果需要多行省略，应单独提供行数属性并改用 `line-clamp` 检测方案。
- Tooltip 被挂载到页面其他位置时，样式不能只依赖父页面的 scoped 选择器。
- 超长内容的 Tooltip 使用 `overflow-wrap: anywhere` 自动换行，并通过视口宽度限制最大展示范围。

