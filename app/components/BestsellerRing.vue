<template>
  <div>
    <div class="ring-stage" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up" @pointerleave="hover = false" @pointerenter="hover = true">
      <div class="ring" :style="{ transform: `rotateY(${angle}deg)` }">
        <div v-for="(p, i) in picks" :key="p.id" class="face" :style="faceStyle(i)">
          <div class="arch ph">
            <img v-if="!failed[p.id]" :src="`/menu/${p.item.image}.webp`" :alt="p.item.name" draggable="false" @error="failed[p.id] = true" class="h-full w-full object-cover" />
            <span v-else class="grid h-full place-items-center text-6xl">🍽️</span>
            <span class="absolute left-1/2 top-3 -translate-x-1/2 rounded-full bg-chili px-3 py-1 text-[11px] font-bold tracking-widest text-white">#{{ i + 1 }}</span>
          </div>
          <p class="mt-2 text-center font-display text-sm font-semibold leading-tight">{{ p.item.name }}</p>
        </div>
      </div>
    </div>

    <div class="mx-auto mt-6 flex max-w-xl flex-col items-center gap-3 text-center">
      <p class="text-xs uppercase tracking-[.3em] text-leaf">Now showing · #{{ active + 1 }}</p>
      <h3 class="font-display text-3xl sm:text-4xl font-semibold">{{ picks[active].item.name }}</h3>
      <p class="text-ink/65">{{ picks[active].why }}</p>
      <div class="mt-1 flex items-center gap-3">
        <button class="grid h-11 w-11 place-items-center rounded-full border border-ink/15 hover:bg-ink hover:text-paper transition" aria-label="Previous" @click="go(-1)">←</button>
        <button class="btn-primary" @click="addItem({ id: picks[active].item.id, name: picks[active].item.name, price: picks[active].item.price })">Add · RM{{ picks[active].item.price.toFixed(2) }}</button>
        <button class="grid h-11 w-11 place-items-center rounded-full border border-ink/15 hover:bg-ink hover:text-paper transition" aria-label="Next" @click="go(1)">→</button>
      </div>
      <p class="text-xs text-ink/40">Drag the ring to spin it</p>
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
const failed = reactive({})
const active = computed(() => ((Math.round(-angle.value / step) % picks.length) + picks.length) % picks.length)

function faceStyle(i) {
  const a = (i * step + angle.value) * (Math.PI / 180)
  const facing = (Math.cos(a) + 1) / 2
  return { transform: `rotateY(${i * step}deg) translateZ(var(--r))`, opacity: 0.25 + facing * 0.75, filter: `saturate(${0.5 + facing * 0.5})` }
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
.ring-stage { --r: 300px; --w: 220px; height: 380px; perspective: 1400px; cursor: grab; touch-action: pan-y; display: grid; place-items: center; }
.ring-stage:active { cursor: grabbing; }
.ring { position: relative; width: var(--w); height: 320px; transform-style: preserve-3d; }
.face { position: absolute; inset: 0; backface-visibility: hidden; user-select: none; }
.arch { position: relative; height: 280px; overflow: hidden; border-radius: 999px 999px 28px 28px; border: 6px solid #fff; box-shadow: 0 30px 50px -25px rgba(110, 11, 18, .55), 0 0 0 1.5px rgba(62, 125, 60, .5); }
@media (max-width: 640px) { .ring-stage { --r: 215px; --w: 165px; height: 330px; } .arch { height: 230px; } .ring { height: 280px; } }
</style>
