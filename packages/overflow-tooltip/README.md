# OverflowTooltip

自适应宽度的单行文本溢出提示组件。内容完整时不启用 Tooltip；内容溢出时显示省略号，悬停后展示全文。

## 使用

```vue
<script setup>
import { OverflowTooltip } from '@personal/vue-element-components'
import '@personal/vue-element-components/style.css'
</script>

<template>
  <div style="width: 100%; min-width: 0">
    <OverflowTooltip :content="longText" />
  </div>
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `content` | `String \| Number` | `''` | 展示内容 |
| `placement` | `String` | `'top'` | Tooltip 展示位置 |
| `showAfter` | `Number` | `200` | Tooltip 延迟显示时间，单位毫秒 |

父级处于 Flex 布局时请设置 `min-width: 0`，确保组件能够随可用宽度收缩。
