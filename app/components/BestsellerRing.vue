<template>
  <div>
    <div class="ring-stage" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up" @pointerleave="hover = false" @pointerenter="hover = true">
      <div class="ring" :style="{ transform: `rotateY(${angle}deg)` }">
        <div v-for="(p, i) in picks" :key="p.id" class="face" :style="faceStyle(i)">
          <Ogee :src="`/menu/${p.item.image}.webp`" :alt="p.item.name" ratio="4 / 5">
            <span class="absolute left-1/2 top-[22%] -translate-x-1/2 rounded-full bg-chili px-3 py-1 text-[11px] font-bold tracking-widest text-white">#{{ i + 1 }}</span>
          </Ogee>
        </div>
      </div>
    </div>

    <div class="mx-auto mt-4 flex max-w-xl flex-col items-center gap-3 text-center">
      <p class="font-thai text-sm text-leaf-light">ขายดีอันดับ {{ active + 1 }}</p>
      <h3 class="font-display text-3xl font-semibold text-paper sm:text-4xl">{{ picks[active].item.name }}</h3>
      <p class="max-w-md text-paper/70">{{ picks[active].why }}</p>
      <div class="mt-2 flex items-center gap-3">
        <button class="grid h-11 w-11 place-items-center rounded-full border border-paper/30 text-paper transition hover:bg-paper hover:text-wok" aria-label="Previous" @click="go(-1)">←</button>
        <button class="btn-light" @click="addItem({ id: picks[active].item.id, name: picks[active].item.name, price: picks[active].item.price })">Add · RM{{ picks[active].item.price.toFixed(2) }}</button>
        <button class="grid h-11 w-11 place-items-center rounded-full border border-paper/30 text-paper transition hover:bg-paper hover:text-wok" aria-label="Next" @click="go(1)">→</button>
      </div>
      <p class="text-xs text-paper/40">Drag the ring to spin it</p>
    </div>
  </div>
</template>

<script setup>
const { byId } = useMenu()
const { addItem } = useCart()
// Edit this list to change the rotation. Photos come from /public/menu/<image>.webp
const picks = [
  { id: 33, why: 'The bowl regulars cross town for. Rich, creamy, properly hot.' },
  { id: 51, why: 'Steamed whole sea bass, zinging with lime and chilli.' },
  { id: 75, why: 'Sweet, silky and our most-ordered coffee.' },
  { id: 54, why: 'Golden butter prawns: crunchy, creamy, gone in minutes.' },
  { id: 16, why: 'Wok-hot chilli chicken that pairs with everything.' },
  { id: 3, why: 'The Western crowd-pleaser: crisp batter, thick fries.' },
].map((p) => ({ ...p, item: byId(p.id) }))

const step = 360 / picks.length
const angle = ref(0)
const hover = ref(false)
const active = computed(() => ((Math.round(-angle.value / step) % picks.length) + picks.length) % picks.length)

function faceStyle(i) {
  const a = (i * step + angle.value) * (Math.PI / 180)
  const facing = (Math.cos(a) + 1) / 2
  return { transform: `rotateY(${i * step}deg) translateZ(var(--r))`, opacity: 0.3 + facing * 0.7, filter: `saturate(${0.5 + facing * 0.5})` }
}

let raf, dragging = false, sx = 0, sa = 0, resumeAt = 0, tween = null
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
function loop(t) {
  if (tween) {
    const k = Math.min(1, (t - tween.t0) / 600), e = 1 - Math.pow(1 - k, 3)
    angle.value = tween.from + (tween.to - tween.from) * e
    if (k >= 1) { tween = null; resumeAt = t + 2500 }
  } else if (!dragging && !hover.value && t > resumeAt && !reduce()) angle.value -= 0.12
  raf = requestAnimationFrame(loop)
}
function go(dir) { tween = { from: angle.value, to: Math.round(angle.value / step) * step - dir * step, t0: performance.now() } }
function down(e) { dragging = true; sx = e.clientX; sa = angle.value; tween = null; e.currentTarget.setPointerCapture?.(e.pointerId) }
function move(e) { if (dragging) angle.value = sa + (e.clientX - sx) * 0.4 }
function up() { if (dragging) { dragging = false; resumeAt = performance.now() + 3000 } }
onMounted(() => { raf = requestAnimationFrame(loop) })
onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<style scoped>
.ring-stage { --r: 290px; --w: 210px; height: 360px; perspective: 1300px; cursor: grab; touch-action: pan-y; display: grid; place-items: center; overflow: hidden; }
.ring-stage:active { cursor: grabbing; }
.ring { position: relative; width: var(--w); height: calc(var(--w) * 1.25); transform-style: preserve-3d; }
.face { position: absolute; inset: 0; backface-visibility: hidden; user-select: none; }
@media (max-width: 640px) { .ring-stage { --r: 185px; --w: 138px; height: 280px; perspective: 1000px; } }
</style>
