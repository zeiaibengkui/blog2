<template>
  <Mafs id="bgL" :height="300" :width="300" style="background-color: var(--bs-body-bg);">
    <defs>
      <linearGradient id="myGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="red" />
        <stop offset="50%" stop-color="gold" />
        <stop offset="100%" stop-color="blue" />
      </linearGradient>
    </defs>
    <Parametric :t="[k, k + 6]" :xy="zeta" :stroked="{ color: '#f0f0f0', weight: 10 }" />
  </Mafs>
</template>

<script lang="ts" setup>
import { Mafs, Parametric } from 'mafs-vue'
import 'mafs-vue/dist/core.css'
import { computed, onMounted, onUnmounted, ref } from 'vue'

const scrollY = ref(0)
const time = ref(0)
let raf = 0
let startTime = 0

onMounted(() => {
  const onScroll = () => { scrollY.value = window.scrollY }
  window.addEventListener('scroll', onScroll, { passive: true })

  const loop = (ts: number) => {
    if (!startTime) startTime = ts
    time.value = (ts - startTime) / 1000
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)

  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    cancelAnimationFrame(raf)
  })
})

const k = computed(() => scrollY.value / 100 + (time.value % 100))

const cache = new Map<number, [number, number]>()

function zetaCriticalLine(t: number, maxIter = 2000): [number, number] {
  maxIter *= (1 - Math.log1p(Math.abs(t) * 0.001))
  let sumRe = 0, sumIm = 0
  for (let n = 1; n <= maxIter; n++) {
    const sign = n % 2 === 1 ? 1 : -1
    const angle = t * Math.log(n)
    const mag = n ** -0.5
    sumRe += sign * mag * Math.cos(angle)
    sumIm += sign * (-mag * Math.sin(angle))
  }
  const twoAngle = t * Math.log(2)
  const twoRe = Math.SQRT2 * Math.cos(twoAngle)
  const twoIm = -Math.SQRT2 * Math.sin(twoAngle)
  const denomRe = 1 - twoRe, denomIm = -twoIm
  const denomSq = denomRe * denomRe + denomIm * denomIm
  const zetaRe = (sumRe * denomRe + sumIm * denomIm) / denomSq
  const zetaIm = (sumIm * denomRe - sumRe * denomIm) / denomSq
  return [(zetaRe - 1) * 1.2, zetaIm * 1.2]
}

function zeta(tRaw: number): [number, number] {
  const t = Math.floor(tRaw * 50) / 50 % 100
  if (!cache.has(t)) cache.set(t, zetaCriticalLine(t))
  return cache.get(t)!
}
</script>

<style lang="scss" scoped>
#bgL {
  position: fixed;
  inset: auto 0 0 auto;
  z-index: -1;
}
</style>
