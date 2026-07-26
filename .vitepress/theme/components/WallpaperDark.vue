<template>
  <canvas id="bg" ref="canvasRef"></canvas>
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted, ref } from 'vue'

const canvasRef = ref<HTMLCanvasElement>()

class Meteor {
  length = 0
  angle = Math.PI / 6
  x = 0
  y = 0
  color = ['white', '', 'transparent']
  speed = 0
  private _vmin = 0
  private _defTime = 0

  init(vmin: number, defTime: number) {
    this._vmin = vmin; this._defTime = defTime
    this.length = (Math.random() * 50 + 50) * vmin
    this.x = Math.random() * -5 * window.innerWidth
    this.y = Math.random() * -5 * window.innerHeight
    const a = Math.ceil(255 - 240 * Math.random())
    this.color = ['white', `rgba(${a},${a},${a},1)`, 'transparent']
    this.speed = (Math.random() * 0.15 + 0.7) * defTime
  }

  update(canvas: HTMLCanvasElement) {
    this.x += this.speed * Math.cos(this.angle)
    this.y += this.speed * Math.sin(this.angle)
    if (this.x + this.length > canvas.width && this.y - this.length > canvas.height) {
      this.init(this._vmin, this._defTime)
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath()
    const grad = ctx.createLinearGradient(this.x, this.y, this.x - this.length * Math.cos(this.angle), this.y - this.length * Math.sin(this.angle))
    grad.addColorStop(0, this.color[0]!)
    grad.addColorStop(0.3, this.color[1]!)
    grad.addColorStop(0.6, this.color[2]!)
    ctx.strokeStyle = grad
    ctx.lineWidth = 3
    ctx.lineTo(this.x - this.length * Math.cos(this.angle), this.y - this.length * Math.sin(this.angle))
    ctx.stroke()
  }
}

class Star {
  x = 0; y = 0; phi = 0; omega = 0
  constructor() {
    this.x = window.innerWidth * Math.random()
    this.y = window.innerHeight * Math.random()
    this.phi = Math.random()
    this.omega = Math.random()
  }
  draw(ctx: CanvasRenderingContext2D, time: number) {
    const opacity = Math.cos(this.phi * 360 + time * 0.002 * this.omega)
    ctx.fillStyle = `rgb(255,255,255,${opacity})`
    ctx.fillText('.', this.x, this.y)
  }
}

onMounted(() => {
  const canvas = canvasRef.value!
  const ctx = canvas.getContext('2d')!
  let vmin = Math.min(window.innerHeight, window.innerWidth) / 100
  let time = 0
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight

  let meteors: Meteor[] = []
  let stars: Star[] = []

  function initArray() {
    meteors = []; stars = []
    for (let i = 0; i < vmin / 50 + 3; i++) {
      meteors.push(new Meteor())
    }
    for (let i = 0; i < (vmin / 50 + 3) * 30; i++) {
      stars.push(new Star())
    }
  }

  for (const m of meteors) m.init(vmin, 16)
  initArray()
  for (const m of meteors) m.init(vmin, 16)

  function animate(newTs: number) {
    const dt = newTs - time
    time = newTs
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (const m of meteors) { m.update(canvas); m.draw(ctx) }
    for (const s of stars) s.draw(ctx, time)
    requestAnimationFrame(animate)
  }
  requestAnimationFrame(animate)

  const onResize = () => {
    vmin = Math.min(window.innerHeight, window.innerWidth) / 100
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    initArray()
    for (const m of meteors) m.init(vmin, 16)
  }
  window.addEventListener('resize', onResize)
  onUnmounted(() => window.removeEventListener('resize', onResize))
})
</script>
