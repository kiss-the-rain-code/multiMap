import * as Cesium from 'cesium'

/**
 * 图层配置（单一数据源）：每个图层就是一个地图影像图源。
 * 新增图源只需在此追加一条配置（createProvider 返回 Cesium.ImageryProvider），
 * store 自动生成开关，LayerPanel 自动渲染，useGlobeLayers 自动加载。
 */
export interface LayerConfig {
  /** 图层唯一标识（与 useGlobeLayers 注册表 key 一致） */
  key: string
  label: string
  color: string
  desc: string
  /** 默认是否开启 */
  visible: boolean
  /** 创建该图层的影像 Provider */
  createProvider: () => Cesium.ImageryProvider
}

export const  DEFAULT_LAYER="esri"

export const layerConfigs: LayerConfig[] = [
//   {
//     key: 'google',
//     label: 'Google 卫星影像',
//     color: '#00ffb2',
//     desc: '高分辨率全球卫星影像（默认）。',
//     visible: false,
//     createProvider: () =>
//       new Cesium.UrlTemplateImageryProvider({
//         url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
//         maximumLevel: 18
//       })
//   },
  {
    key: 'esri',
    label: 'Esri 世界影像',
    color: '#00d2ff',
    desc: 'Esri World Imagery 卫星影像。',
    visible: true,
    createProvider: () =>
      new Cesium.UrlTemplateImageryProvider({
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        maximumLevel: 17
      })
  },
//   {
//     key: 'dark',
//     label: 'CartoDB 暗色底图',
//     color: '#387bff',
//     desc: '深色矢量底图，贴合 HUD 暗色主题。',
//     visible: false,
//     createProvider: () =>
//       new Cesium.UrlTemplateImageryProvider({
//         url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
//         subdomains: ['a', 'b', 'c', 'd'],
//         maximumLevel: 19
//       })
//   },
  {
    key: 'osm',
    label: 'OpenStreetMap',
    color: '#47ffb8',
    desc: '开放街道图标准底图。',
    visible: false,
    createProvider: () =>
      new Cesium.OpenStreetMapImageryProvider({
        url: 'https://tile.openstreetmap.org/'
      })
  }
]

export const getProvider=(key:string)=>{
   const layer=layerConfigs.find(item => item.key === key)
   return layer?layer.createProvider():""
}