import type { Ref } from 'vue'
import { useGlobeViewer } from './useGlobeViewer'
import { useGlobeLayers } from './useGlobeLayers'
import { useGlobeTools } from './useGlobeTools'

/**
 * 地球组合入口：装配 viewer 生命周期 + 图层管理 + 交互工具。
 * 组件侧只需渲染一个容器 div 并 defineExpose(useGlobe(container))。
 */
export function useGlobe(container: Ref<HTMLDivElement | undefined>) {
  const { viewer } = useGlobeViewer(container)
  const layers = useGlobeLayers(viewer)
  const tools = useGlobeTools(viewer)

  return {
    viewer,
    // 图层管理
    setLayerVisible: layers.setLayerVisible,
    // 交互工具
    ...tools
  }
}
