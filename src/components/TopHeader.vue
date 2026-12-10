<template>
  <header class="absolute left-6 top-6 right-6 z-30 flex items-start justify-between">
    <!-- 品牌区 -->
    <div class="flex items-center gap-3">
      <div class="hud-glass flex h-11 w-11 items-center justify-center rounded-xl">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" class="text-primary-container">
          <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.4" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" stroke-width="1.1" />
          <path d="M12 3v18" stroke="currentColor" stroke-width="1.1" />
        </svg>
      </div>
      <div>
        <div class="flex items-center gap-2">
          <span class="text-[15px] font-semibold tracking-wide text-on-surface">GeoMind</span>
          <span class="rounded-md border border-primary-container/25 bg-primary-container/10 px-1.5 py-0.5 font-mono text-[9px] tracking-wider text-primary-container">
            v2.4
          </span>
        </div>
        <div class="mt-0.5 flex items-center gap-2 text-[11px] text-on-surface-variant/70">
          <span class="inline-flex items-center gap-1.5">
            <span class="relative flex h-1.5 w-1.5">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-container opacity-60"></span>
              <span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary-container"></span>
            </span>
            Agent Online
          </span>
          <!-- <span class="text-outline">·</span>
          <span class="font-mono">EPSG 4326</span> -->
        </div>
      </div>
    </div>

    <!-- 右侧遥测 / 图层 / 账户 -->
    <div class="flex items-center gap-3">
      <!-- <div class="hud-glass hidden items-center gap-3 rounded-full px-4 py-2 font-mono text-[10px] text-on-surface-variant/80 md:flex">
        <span class="flex items-center gap-1.5">
          <i class="h-1 w-1 rounded-full bg-secondary-container"></i>
          POS 121.473°E
        </span>
        <span class="h-3 w-px bg-white/10"></span>
        <span class="flex items-center gap-1.5">
          <i class="h-1 w-1 rounded-full bg-tertiary"></i>
          31.230°N
        </span>
      </div> -->

      <button
        class="hud-glass flex h-9 items-center gap-2 rounded-full px-3 text-[11px] text-on-surface-variant transition-colors hover:border-primary-container/40 hover:text-primary-container"
        @click="emit('toggle-layers')"
      >
        <el-icon><Grid /></el-icon>
        图层
      </button>

      <div class="hud-glass flex h-9 w-9 items-center justify-center rounded-full text-on-surface-variant">
        <el-icon class="text-[15px]"><User /></el-icon>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { Grid, User } from '@element-plus/icons-vue'

const emit = defineEmits<{ (e: 'toggle-layers'): void }>()
</script>
