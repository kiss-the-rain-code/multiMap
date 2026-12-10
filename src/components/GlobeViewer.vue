<template>
  <div ref="container" class="h-full w-full"></div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useGlobe } from '../composables/globe'

const container = ref<HTMLDivElement>()

const globe = useGlobe(container)

// 暴露给父组件（App.vue 通过 ref 调用缩放/图层/飞行等能力）
defineExpose(globe)
</script>
