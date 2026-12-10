import { onBeforeUnmount, onMounted, shallowRef, type Ref } from 'vue'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import Compass from '@cesium-extends/compass';
import { HOME_VIEW, ZOOM_RANGE } from './config'

/**
 * 地球视图核心：只负责 Cesium.Viewer 的创建/销毁与深色场景样式。
 * 业务图层与交互工具请分别见 useGlobeLayers / useGlobeTools。
 */
export function useGlobeViewer(container: Ref<HTMLDivElement | undefined>) {
  const viewer = shallowRef<Cesium.Viewer>()

  onMounted(() => {
    const v = new Cesium.Viewer(container.value as HTMLDivElement, {
      animation: false,
      baseLayerPicker: false,
      fullscreenButton: false,
      geocoder: false,
      homeButton: false,
      infoBox: false,
      sceneModePicker: false,
      selectionIndicator: false,
      timeline: false,
      navigationHelpButton: false,
      shouldAnimate: true,
      terrain: Cesium.Terrain.fromWorldTerrain(),
      baseLayer: false
    })
    viewer.value = v

    // 深色空间场景
    const scene = v.scene
    scene.backgroundColor = Cesium.Color.fromCssColorString('#05070b')
    scene.globe.baseColor = Cesium.Color.fromCssColorString('#0a0e15')
    scene.globe.enableLighting = false
    scene.globe.showGroundAtmosphere = false
    scene.screenSpaceCameraController.minimumZoomDistance = ZOOM_RANGE.min
    scene.screenSpaceCameraController.maximumZoomDistance = ZOOM_RANGE.max

    v.camera.setView({
      destination: Cesium.Cartesian3.fromDegrees(HOME_VIEW.lon, HOME_VIEW.lat, HOME_VIEW.height)
    })
    const compass = new Compass(v);
  })

  onBeforeUnmount(() => {
    viewer.value?.destroy()
    viewer.value = undefined
  })

  return { viewer }
}
