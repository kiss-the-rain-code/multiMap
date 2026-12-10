<template>
  <!-- 关闭后的重开入口 -->
  <button
    v-if="closed"
    class="hud-glass absolute left-6 top-20 z-30 flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-mono tracking-wider text-on-surface-variant transition-colors hover:border-primary-container/40 hover:text-primary-container"
    @click="closed = false"
  >
    <el-icon><ChatDotRound /></el-icon>
    打开会话
  </button>

  <!-- 折叠后的窄栏 -->
  <div v-else-if="collapsed" class="absolute left-6 top-20 z-30">
    <button
      class="hud-glass flex h-10 w-10 items-center justify-center rounded-xl text-on-surface-variant transition-colors hover:border-primary-container/40 hover:text-primary-container"
      title="展开会话面板"
      @click="collapsed = false"
    >
      <el-icon><Expand /></el-icon>
    </button>
  </div>

  <!-- 完整会话面板 -->
  <aside
    v-else
    class="absolute bottom-8 left-6 top-20 z-30 flex w-[400px] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a0e15]/75 shadow-[0_20px_60px_rgba(0,0,0,0.7)] backdrop-blur-2xl transition-all"
  >
    <!-- 面板头 -->
    <div class="flex items-center justify-between border-b border-white/5 bg-white/[0.02] px-4 py-3">
      <div class="flex items-center gap-2">
        <div class="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(0,255,178,0.6)]"></div>
        <span class="font-mono text-xs font-semibold uppercase tracking-wide text-white">Spatial Intelligence Session</span>
      </div>
      <div class="flex items-center gap-1">
        <button class="flex h-6 w-6 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/5 hover:text-white" title="收起面板" @click="collapsed = true">
          <el-icon><ArrowLeft /></el-icon>
        </button>
        <button class="flex h-6 w-6 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/5 hover:text-white" title="关闭" @click="closed = true">
          <el-icon><Close /></el-icon>
        </button>
      </div>
    </div>

    <!-- 会话滚动区 -->
    <div ref="bodyRef" class="flex-1 overflow-y-auto p-4 text-xs">
      <div class="flex flex-col gap-4">
        <!-- 历史分隔 -->
        <div class="flex select-none items-center gap-2 py-1">
          <div class="h-px flex-1 bg-white/10"></div>
          <span class="rounded-full border border-white/5 bg-white/[0.04] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-slate-500">历史记录 · 10:24</span>
          <div class="h-px flex-1 bg-white/10"></div>
        </div>

        <!-- 历史用户提问 -->
        <div class="flex max-w-[90%] flex-col items-end gap-1.5 self-end">
          <div class="flex items-center gap-1.5 font-mono text-[10px] text-slate-500">
            <span>User Query</span>
            <span class="text-slate-600">10:24:12</span>
          </div>
          <div class="rounded-2xl rounded-tr-sm border border-white/5 bg-surface-container/70 px-3.5 py-2 text-xs leading-relaxed text-slate-300">
            上海虹桥枢纽 1km 医疗与应急急救资源拓扑分析
          </div>
        </div>

        <!-- 历史结果卡 -->
        <div class="flex flex-col gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-3 font-mono text-[10px]">
          <div class="flex items-center justify-between text-slate-400">
            <div class="flex items-center gap-1.5 text-slate-300">
              <el-icon class="text-[13px] text-cyan-400"><CircleCheck /></el-icon>
              <span class="font-medium">空间检索完成 · 3 处响应点位</span>
            </div>
            <span class="text-[9px] text-slate-500">0.4s</span>
          </div>
          <div class="grid grid-cols-2 gap-2 pt-1 text-[10px]">
            <div class="flex flex-col gap-0.5 rounded-lg border border-white/5 bg-surface-dim/60 p-2">
              <span class="text-[9px] text-slate-500">平均响应距离</span>
              <span class="text-[13px] font-bold text-cyan-400">420m</span>
            </div>
            <div class="flex flex-col gap-0.5 rounded-lg border border-white/5 bg-surface-dim/60 p-2">
              <span class="text-[9px] text-slate-500">应急通道覆盖率</span>
              <span class="text-[13px] font-bold text-emerald-400">98.5%</span>
            </div>
          </div>
          <p class="border-t border-white/5 pt-1 font-sans text-[10px] leading-relaxed text-slate-400">
            已匹配新虹街道急救分站、虹桥天地急救驿站等 3 处急救单元，具备全天候绿波通道保障能力。
          </p>
        </div>

        <!-- 当前会话分隔 -->
        <div class="flex select-none items-center gap-2 py-1">
          <div class="h-px flex-1 bg-emerald-500/20"></div>
          <div class="flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald-400">
            <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"></span>
            <span>当前会话 · 14:28</span>
          </div>
          <div class="h-px flex-1 bg-emerald-500/20"></div>
        </div>

        <!-- 当前用户提问 -->
        <div class="flex max-w-[90%] flex-col items-end gap-1.5 self-end">
          <div class="flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
            <span>User Query</span>
            <span class="text-slate-600">14:28:09</span>
          </div>
          <div class="rounded-2xl rounded-tr-sm border border-white/10 bg-surface-container px-3.5 py-2.5 text-xs leading-relaxed text-slate-200 shadow-sm">
            长三角城市群空间夜间灯光与人口集聚度关联分析
          </div>
        </div>

        <!-- Agent 推理链路 -->
        <div class="flex flex-col gap-2 rounded-xl border border-emerald-500/20 bg-black/30 p-2.5 font-mono text-[11px]">
          <div class="flex cursor-pointer items-center justify-between text-emerald-400">
            <div class="flex items-center gap-1.5">
              <el-icon class="animate-pulse text-[15px]"><Cpu /></el-icon>
              <span class="font-medium">空间推理链路 (4 步就绪)</span>
            </div>
            <span class="text-[10px] text-slate-500">已完成 · 0.8s</span>
          </div>
          <div class="ml-1 flex flex-col gap-1.5 border-l border-emerald-500/25 pl-3 pt-1 text-[10px] text-slate-400">
            <div class="flex items-center justify-between text-slate-300">
              <span>1. 意图解析: 空间多维回归建模</span>
              <el-icon class="text-[13px] text-emerald-400"><Check /></el-icon>
            </div>
            <div class="flex items-center justify-between text-slate-300">
              <span>2. 拓扑网格检索: VIIRS-DNB 夜间灯光</span>
              <el-icon class="text-[13px] text-emerald-400"><Check /></el-icon>
            </div>
            <div class="flex items-center justify-between text-slate-300">
              <span>3. 栅格人口常驻热力向量对齐</span>
              <el-icon class="text-[13px] text-emerald-400"><Check /></el-icon>
            </div>
            <div class="flex items-center justify-between text-slate-300">
              <span>4. 3D 地球着色器图层挂载 (GeoJSON/Mesh)</span>
              <el-icon class="text-[13px] text-emerald-400"><Check /></el-icon>
            </div>
          </div>
        </div>

        <!-- 结构化指标 -->
        <div class="grid grid-cols-2 gap-2">
          <div class="flex flex-col gap-1 rounded-xl border border-white/5 bg-white/[0.03] p-3">
            <span class="font-mono text-[10px] text-slate-400">集聚度指数 (S-Index)</span>
            <div class="flex items-baseline gap-1.5">
              <span class="font-mono text-xl font-bold text-emerald-400">94.2</span>
              <span class="font-mono text-[10px] text-emerald-400/70">+3.8% ↑</span>
            </div>
            <span class="text-[9px] text-slate-500">超强核心枢纽连续分布</span>
          </div>
          <div class="flex flex-col gap-1 rounded-xl border border-white/5 bg-white/[0.03] p-3">
            <span class="font-mono text-[10px] text-slate-400">强辐射半径 (Radius)</span>
            <div class="flex items-baseline gap-1.5">
              <span class="font-mono text-xl font-bold text-cyan-400">150</span>
              <span class="font-mono text-[10px] text-slate-400">km</span>
            </div>
            <span class="text-[9px] text-slate-500">覆盖上海·苏州·无锡轴带</span>
          </div>
        </div>

        <!-- 柱状图摘要 -->
        <div class="flex flex-col gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-3">
          <div class="flex items-center justify-between text-[11px]">
            <span class="font-medium text-slate-300">多核次级组团光通量对比 (nW·cm⁻²·sr⁻¹)</span>
            <span class="font-mono text-[10px] text-slate-500">2024Q3</span>
          </div>
          <div class="flex flex-col gap-2 pt-1 font-mono text-[10px]">
            <div>
              <div class="mb-1 flex justify-between text-slate-400">
                <span>上海主城区-大虹桥</span>
                <span class="text-emerald-400">64.8</span>
              </div>
              <div class="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                <div class="h-full rounded-full bg-gradient-to-r from-emerald-500 to-primary-container" style="width: 95%"></div>
              </div>
            </div>
            <div>
              <div class="mb-1 flex justify-between text-slate-400">
                <span>苏州工业园区-相城</span>
                <span class="text-cyan-400">51.2</span>
              </div>
              <div class="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                <div class="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400" style="width: 76%"></div>
              </div>
            </div>
            <div>
              <div class="mb-1 flex justify-between text-slate-400">
                <span>杭州未来科技城-钱江</span>
                <span class="text-slate-300">48.6</span>
              </div>
              <div class="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                <div class="h-full rounded-full bg-slate-400" style="width: 71%"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- 空间拓扑结论 -->
        <div class="flex flex-col gap-1.5 rounded-xl border border-white/5 bg-white/[0.02] p-3">
          <div class="flex items-center gap-1.5 font-mono text-[11px] font-medium text-emerald-400">
            <el-icon class="text-[14px]"><MagicStick /></el-icon>
            <span>空间拓扑结论</span>
          </div>
          <p class="text-[11px] leading-5 text-slate-300">
            沪宁沿线夜间高亮度网格与常住人口密度 Pearson 相关系数高达
            <span class="font-mono text-emerald-300">0.89</span>，呈现高度连绵一体化形态；环太湖生态缓冲区与产业走廊界限清晰，具备极高韧性特征。
          </p>
        </div>

        <!-- 实时追加的用户提问 -->
        <div v-for="q in liveQueries" :key="q.id" class="flex max-w-[90%] flex-col items-end gap-1.5 self-end">
          <div class="flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
            <span>User Query</span>
            <span class="text-slate-600">{{ q.time }}</span>
          </div>
          <div class="rounded-2xl rounded-tr-sm border border-white/10 bg-surface-container px-3.5 py-2.5 text-xs leading-relaxed text-slate-200 shadow-sm">
            {{ q.text }}
          </div>
        </div>

        <!-- 滚动提示 -->
        <div class="flex select-none items-center justify-center pb-0.5 pt-1">
          <button class="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-400 transition-all hover:bg-white/10 hover:text-slate-200" @click="scrollToBottom">
            <el-icon class="text-[12px] text-emerald-400"><ArrowDown /></el-icon>
            <span>已滚动至最新分析</span>
          </button>
        </div>
      </div>
    </div>

    <!-- 快捷操作 + 输入区 -->
    <div class="flex shrink-0 flex-col gap-2.5 border-t border-white/10 bg-[#0a0e15]/85 p-3.5">
      <div class="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-0.5">
        <button
          v-for="(chip,i) in store.chips"
          :key="i"
          class="flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-300 transition-all hover:border-primary-container/30 hover:text-white"
        >
          <el-icon class="rounded-full h-3 w-3 hover:text-emerald-800 cursor-pointer" @click="chipDelete"><Close /></el-icon>
          <span>{{ chip.label }}-{{ i+1 }}</span>
        </button>
      </div>

      <div class="flex flex-col gap-2 rounded-xl border border-white/10 bg-surface-dim/80 p-2.5 shadow-inner">
        <form class="flex min-w-0 items-center" @submit.prevent="submit">
          <input
            v-model="input"
            type="text"
            placeholder="对地球提问：探索空间拓扑、地理分布..."
            class="w-full bg-transparent px-1 text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
          />
        </form>
        <div class="flex items-center justify-between border-t border-white/5 pt-1">
          <div class="flex items-center gap-1 text-slate-400">
            <button class="flex h-6 w-6 items-center justify-center rounded-lg transition-colors hover:bg-white/10 hover:text-emerald-400" title="定位至当前视野坐标">
              <el-icon class="text-[15px]"><Aim /></el-icon>
            </button>
            <button @click="emit('drawer-range','RECTANGLE')" class="flex h-6 w-6 items-center justify-center rounded-lg transition-colors hover:bg-white/10 hover:text-emerald-400" title="矩形选择区域">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
              </svg>
            </button>
             <button @click="emit('drawer-range','POLYGON')" class="flex h-6 w-6 items-center justify-center rounded-lg transition-colors hover:bg-white/10 hover:text-emerald-400" title="多边形选择区域">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2l9 7-3.5 10.5h-11L3 9z" />
              </svg>
            </button>
            <button class="flex h-6 w-6 items-center justify-center rounded-lg transition-colors hover:bg-white/10 hover:text-cyan-400" title="上传 GIS 矢量或栅格数据">
              <el-icon class="text-[15px]"><Paperclip /></el-icon>
            </button>
            <button class="flex h-6 w-6 items-center justify-center rounded-lg transition-colors hover:bg-white/10 hover:text-white" title="语音空间交互">
              <el-icon class="text-[15px]"><Microphone /></el-icon>
            </button>
          </div>
          <div class="flex items-center gap-2">
            <span class="font-mono text-[10px] text-slate-500">Shift+↵ 换行</span>
            <button
              class="flex cursor-pointer items-center gap-1 rounded-lg bg-gradient-to-r from-emerald-400 to-primary-container px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-[0_0_12px_rgba(0,255,178,0.3)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              :disabled="status === 'busy'"
              @click="submit"
            >
              <span>{{ status === 'busy' ? '分析中' : '发送' }}</span>
              <el-icon class="text-[14px]"><Right /></el-icon>
            </button>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'
import type {StartOption} from '@cesium-extends/drawer';
import {
  ArrowDown,
  ArrowLeft,
  Aim,
  ChatDotRound,
  Check,
  CircleCheck,
  Close,
  Cpu,
  Expand,
  MagicStick,
  Microphone,
  Paperclip,
  Right
} from '@element-plus/icons-vue'
import type { AgentStatus } from '../stores/app'
import { useAppStore } from '../stores/app'

const props = defineProps<{ status: AgentStatus }>()
const emit = defineEmits<{ 
  (e: 'analyze', query: string): void 
  (e: 'drawer-range', type: StartOption['type']): void
}>()

const closed = ref(true)
const collapsed = ref(false)
const input = ref('')
const bodyRef = ref<HTMLDivElement>()
const store = useAppStore()


const liveQueries = ref<Array<{ id: number; text: string; time: string }>>([])
let seq = 0

function submit() {
  const text = input.value.trim()
  if (!text || props.status === 'busy') return
  emit('analyze', text)
  liveQueries.value.push({
    id: ++seq,
    text,
    time: new Date().toTimeString().slice(0, 8)
  })
  input.value = ''
  scrollToBottom()
}

function scrollToBottom() {
  nextTick(() => {
    if (bodyRef.value) {
      bodyRef.value.scrollTop = bodyRef.value.scrollHeight
    }
  })
}

const chipDelete=()=>{
  return
}
</script>
