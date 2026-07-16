<template>
  <main class="page">
    <h1>Vue Element Components</h1>
    <p class="description">拖动下方容器右侧边缘，观察 Tooltip 根据实际宽度自动启用或关闭。</p>

    <section class="demo-card">
      <h2>OverflowTooltip</h2>
      <div class="resizable-box">
        <OverflowTooltip :content="longText" />
      </div>

      <el-table :data="tableData" border class="demo-table">
        <el-table-column label="名称" min-width="100">
          <template #default="scope">
            <OverflowTooltip :content="scope.row.name" />
          </template>
        </el-table-column>
        <el-table-column label="说明" min-width="160">
          <template #default="scope">
            <OverflowTooltip :content="scope.row.description" />
          </template>
        </el-table-column>
      </el-table>
    </section>
  </main>
</template>

<script setup>
const longText = '这是一段非常非常长的文本，容器宽度不足时会显示省略号并在鼠标悬停后展示完整内容。'

const tableData = [
  {
    name: 'OverflowTooltip',
    description: '不设置固定宽度，可以跟随表格列宽、Flex 容器或响应式布局自动变化。',
  },
]
</script>
