import { defineStore } from 'pinia'
import { reactive, ref ,shallowRef} from 'vue'
import { layerConfigs ,DEFAULT_LAYER} from '../config/layerConfigs'
import * as Cesium from 'cesium'

export type AgentStatus = 'online' | 'busy'

/** 图层运行时状态：展示元信息 + 响应式开关 value */
export interface LayerState {
  key: string
  label: string
  color: string
  desc: string
  value: boolean
}

export  interface Region {
  label:String
  entity:Cesium.Entity | null
  position:Cesium.Cartesian3[]|null
}

/**
 * 全局应用状态：Agent 状态、图层配置与开关、抽屉显隐。
 * 图层由 config/layerConfigs.ts 初始化，新增图源无需改动此文件。
 */
export const useAppStore = defineStore('app', () => {
  const agentStatus = ref<AgentStatus>('busy')
  const layersOpen = ref(false)
  const chips=ref<Region[]>([])
  const baseLayer=ref(DEFAULT_LAYER)
  
  // 由图层配置初始化：仅取展示字段 + 一个响应式开关
  const layers = reactive<LayerState[]>(
    layerConfigs.map(({ key, label, color, desc, visible }) => {
      return {
        key,
        label,
        color,
        desc,
        value: visible
      }
    })
  )

  function setAgentStatus(status: AgentStatus) {
    agentStatus.value = status
  }

  return {
    agentStatus,
    layersOpen,
    layers,
    baseLayer,
    chips,
    setAgentStatus
  }
})
