<template>
  <div class="relative h-screen w-screen select-none overflow-hidden bg-surface-pitch font-sans text-on-surface antialiased">
    <!-- 三维地球 -->
    <GlobeViewer ref="globeRef" class="absolute inset-0 z-0" />

    <!-- 环境光晕 / 暗角 -->
    <div class="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_45%,rgba(0,255,178,0.04)_0%,transparent_60%)]"></div>
    <div class="pointer-events-none absolute inset-0 z-10 shadow-[inset_0_0_140px_rgba(5,7,11,0.85)]"></div>

    <TopHeader @toggle-layers="store.layersOpen = true" />
    <MapControls
      @zoom-in="globeRef?.zoomIn()"
      @zoom-out="globeRef?.zoomOut()"
      @reset="globeRef?.resetView()"
    />
    <ChatPanel :status="store.agentStatus" @analyze="onAnalyze"    @drawer-range="(type: StartOption['type']) => globeRef?.drawerRange(type)"/>
    <StatusFooter />

    <LayerPanel v-model="store.layersOpen" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch,onMounted, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import GlobeViewer from './components/GlobeViewer.vue'
import TopHeader from './components/TopHeader.vue'
import MapControls from './components/MapControls.vue'
import ChatPanel from './components/ChatPanel.vue'
import StatusFooter from './components/StatusFooter.vue'
import LayerPanel from './components/LayerPanel.vue'
import { useAppStore } from './stores/app'
import type {StartOption} from '@cesium-extends/drawer';

interface GlobeHandle {
  zoomIn(): void
  zoomOut(): void
  resetView(): void
  flyToQuery(q: string): void
  setLayerVisible(key: string,old:string|undefined): void
  drawerRange(type:StartOption['type']): void
}

const store = useAppStore()
const globeRef = ref<GlobeHandle | null>(null)

// 图层切换
watch(
  () => store.baseLayer,
  (v,old) => {
    if (!v) return
    globeRef.value?.setLayerVisible(v,old)
  },
  { immediate: true }
)

onMounted(() => {
  // 用 nextTick 确保 ref 已经绑定到组件实例上
  nextTick(() => {
    if (store.baseLayer && globeRef.value) {
      globeRef.value.setLayerVisible(store.baseLayer, undefined)
    }
  })
})

function onAnalyze(query: string) {
  if (!query.trim()) return
  store.setAgentStatus('busy')
  ElMessage.success(`分析任务已提交 · ${query}`)
  globeRef.value?.flyToQuery(query)
  window.setTimeout(() => store.setAgentStatus('online'), 1600)
}
</script>
