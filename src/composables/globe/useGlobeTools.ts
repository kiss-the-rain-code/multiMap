import type { ShallowRef } from 'vue'
import * as Cesium from 'cesium'
import { HOME_VIEW } from './config'
import Drawer from '@cesium-extends/drawer';
import type {StartOption} from '@cesium-extends/drawer';
import { useAppStore } from '../../stores/app'

/**
 * 视图交互工具：缩放、复位、飞行。
 * 后续测量（测距/测面积）、绘图（点/线/面）等工具在此扩展：
 * 新增 activeTool 状态 + Cesium.ScreenSpaceEventHandler 处理器即可，
 * 无需改动组件与图层逻辑。
 */
export function useGlobeTools(viewer: ShallowRef<Cesium.Viewer | undefined>) {
  const store = useAppStore()
  function zoomIn() {
    const v = viewer.value
    if (!v) return
    v.camera.zoomIn(v.camera.positionCartographic.height * 0.25)
  }

  function zoomOut() {
    const v = viewer.value
    if (!v) return
    v.camera.zoomOut(v.camera.positionCartographic.height * 0.35)
  }

  function resetView() {
    viewer.value?.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(HOME_VIEW.lon, HOME_VIEW.lat, HOME_VIEW.height),
      duration: 1.2
    })
  }

  function flyTo(lon: number, lat: number, height: number) {
    viewer.value?.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(lon, lat, height),
      duration: 1.6
    })
  }

  /** 占位：自然语言 → 空间定位。后续接入后端分析结果后替换为真实图层定位。 */
  function flyToQuery(query: string) {
    const q = query.toLowerCase()
    let target = { lon: 105, lat: 28, height: 12000000 }
    if (q.includes('上海') || q.includes('医院') || q.includes('长三角') || q.includes('人口')) {
      target = { lon: 121.47, lat: 31.23, height: 4200000 }
    } else if (q.includes('空港') || q.includes('全球') || q.includes('机场')) {
      target = { lon: 30, lat: 20, height: 26000000 }
    }
    flyTo(target.lon, target.lat, target.height)
  }

  const drawerRange=(drawerType: StartOption['type'])=>{
    const v = viewer.value
    if (!v) return
    const drawer = new Drawer(v,{
       tips: {
        init: '点击开始绘制',
        start: '左键添加点，右键删除点，双击结束',
        end: '绘制完成！'
      },
    });
    drawer.start({
      type: drawerType,
     
      finalOptions: {
        material: Cesium.Color.RED.withAlpha(0.5),
      },
      onEnd: (entity, positions) => {
        store.chips.push({
          entity,
          position:positions,
          label:"选择区域"
        })
      },
    });
  }

  return { zoomIn, zoomOut, resetView, flyTo, flyToQuery,drawerRange }
}
