<template>
  <el-tooltip
    :content="displayText"
    :disabled="!isOverflow"
    :placement="placement"
    :show-after="showAfter"
    popper-class="overflow-tooltip-popper"
  >
    <span ref="contentRef" class="overflow-tooltip-content">{{ displayText }}</span>
  </el-tooltip>
</template>

<script>
export default {
  name: 'OverflowTooltip',
  props: {
    content: {
      type: [String, Number],
      default: '',
    },
    placement: {
      type: String,
      default: 'top',
    },
    showAfter: {
      type: Number,
      default: 200,
    },
  },
  data() {
    return {
      isOverflow: false,
      resizeObserver: null,
    }
  },
  computed: {
    displayText() {
      return this.content == null ? '' : String(this.content)
    },
  },
  watch: {
    displayText() {
      this.$nextTick(this.updateOverflow)
    },
  },
  mounted() {
    this.$nextTick(this.updateOverflow)
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(this.updateOverflow)
      this.resizeObserver.observe(this.$refs.contentRef)
    } else {
      window.addEventListener('resize', this.updateOverflow)
    }
  },
  beforeUnmount() {
    this.cleanup()
  },
  beforeDestroy() {
    this.cleanup()
  },
  methods: {
    updateOverflow() {
      const element = this.$refs.contentRef
      this.isOverflow = Boolean(element && element.scrollWidth > element.clientWidth + 1)
    },
    cleanup() {
      this.resizeObserver?.disconnect()
      window.removeEventListener('resize', this.updateOverflow)
    },
  },
}
</script>

<style scoped>
.overflow-tooltip-content {
  display: block;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>

<style>
.overflow-tooltip-popper {
  max-width: 80vw;
  overflow-wrap: anywhere;
  white-space: normal;
}
</style>
