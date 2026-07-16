# Vue Element Components

个人 Vue 3 + Element Plus 公共组件库。

## 开始开发

```bash
npm install
npm run dev
```

## 构建组件库

```bash
npm run build
```

构建产物输出到 `dist`，Vue 和 Element Plus 作为外部依赖，不会被重复打包。

## 整体安装

```js
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import PersonalComponents from '@personal/vue-element-components'
import '@personal/vue-element-components/style.css'

const app = createApp(App)
app.use(ElementPlus)
app.use(PersonalComponents)
app.mount('#app')
```

## 单独引入

```vue
<script setup>
import { OverflowTooltip } from '@personal/vue-element-components'
import '@personal/vue-element-components/style.css'
</script>
```

## 目录

```text
packages/                 组件源码和统一导出入口
  overflow-tooltip/       OverflowTooltip 组件
playground/               本地调试和演示页面
dist/                     构建产物
```
