import { watch, type ShallowRef } from 'vue'
import * as Cesium from 'cesium'
import { getProvider} from '../../config/layerConfigs'
import { useAppStore } from '../../stores/app'
import { tr } from 'element-plus/lib/locales.js'



/**
 * 图层管理：依据 layerConfigs 加载影像图源，开关仅切换 ImageryLayer.show。
 * 新增图源：在 config/layerConfigs.ts 追加一条 createProvider 配置即可，此处无需改动。
 */
export const useGlobeLayers=(viewer: ShallowRef<Cesium.Viewer | undefined>)=> {
  // key → 影像图层 注册表（key 与 layerConfigs 一致）
  const imageryLayers = new Map<string, Cesium.ImageryLayer>()
  const store = useAppStore()
  const setLayerVisible=(key:string,old:string|undefined)=>{
      const layer = imageryLayers.get(key)
      const oldLayer=old&&imageryLayers.get(old)
      const provider=getProvider(key)
      if(!layer&&viewer.value&&provider){
        const imageryLayer=viewer.value.imageryLayers.addImageryProvider(provider)
        imageryLayers.set(key,imageryLayer)
      }
      if (layer) layer.show = true
      if (oldLayer) oldLayer.show = false
  }
  return { setLayerVisible }
}
