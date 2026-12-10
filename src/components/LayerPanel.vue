<template>
  <el-drawer
    v-model="visible"
    title="图层管理"
    direction="rtl"
    size="320px"
    :modal="false"
    modal-penetrable
    class="layer-drawer"
  >

    <div class="flex flex-col gap-5">
      <el-radio-group v-model="store.baseLayer"   class="w-full flex flex-col space-y-2.5">
        <div 
        v-for="layer in store.layers" :key="layer.key" 
          :class="[
            'group relative flex items-start space-x-3 p-3 rounded-xl border transition-all duration-200 cursor-pointer w-full',
            store.baseLayer === layer.key 
              ? 'bg-[#181c23] border-[#00ffb2] shadow-[0_0_15px_rgba(0,255,178,0.15)]' 
              : 'bg-[#0f131b] border-[#353941] hover:border-slate-500 hover:bg-[#181c23]/60'
          ]"
          @click="setBaseLayer(layer)"
        >
          <!-- 缩略图 / 图标占位 -->
          <div class="w-10 h-10 rounded-lg bg-[#181c23] border border-[#353941] flex items-center justify-center flex-shrink-0 overflow-hidden relative">
            <div class="absolute inset-0 opacity-40 bg-gradient-to-br from-[#00ffb2]/20 to-transparent"></div>
            <span class="text-xs font-mono font-bold text-[#00ffb2]">{{ layer.color }}</span>
          </div>

          <!-- 文本描述 -->
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-white truncate">{{ layer.label }}</span>
            </div>
            <p class="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{{ layer.desc }}</p>
          </div>

          <!-- Element Plus 单选框 (Radio Indicator) -->
          <div class="flex items-center h-full pt-2">
            <el-radio class="custom-el-radio m-0 p-0 pointer-events-none" :value="layer.key">
          
            </el-radio>
          </div>
        </div>
      </el-radio-group>
    </div>

    <!-- <template #footer>
      <p class="font-mono text-[10px] tracking-wider text-outline">GEOMIND SPATIAL ENGINE · LAYERS</p>
    </template> -->
  </el-drawer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore,LayerState } from '../stores/app'



const store = useAppStore()

const visible = computed({
  get: () => store.layersOpen,
  set: (v: boolean) => (store.layersOpen = v)
})

const setBaseLayer=(val:LayerState)=>{
    store.baseLayer=val.key  
}

</script>
