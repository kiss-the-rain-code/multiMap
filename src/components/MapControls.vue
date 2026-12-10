<template>
  <div class="absolute right-6 top-1/2 z-30 flex -translate-y-1/2 flex-col items-center gap-2">
    <button
      class="hud-glass flex h-9 w-9 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:border-primary-container/40 hover:text-primary-container"
      title="复位视图"
      @click="emit('reset')"
    >
      <el-icon><Aim /></el-icon>
    </button>
    <button
      class="hud-glass flex h-9 w-9 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:border-primary-container/40 hover:text-primary-container"
      title="放大"
      @click="emit('zoom-in')"
    >
      <el-icon><Plus /></el-icon>
    </button>
    <button
      class="hud-glass flex h-9 w-9 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:border-primary-container/40 hover:text-primary-container"
      title="缩小"
      @click="emit('zoom-out')"
    >
      <el-icon><Minus /></el-icon>
    </button>

  </div>
</template>

<script setup lang="ts">
import { Plus, Minus, Aim } from '@element-plus/icons-vue'

const emit = defineEmits<{
  (e: 'zoom-in'): void
  (e: 'zoom-out'): void
  (e: 'reset'): void
}>()
</script>
