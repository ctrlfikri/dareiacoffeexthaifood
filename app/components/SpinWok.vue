<template>
  <div class="grid items-center gap-8 md:grid-cols-2">
    <div>
      <p class="text-xs uppercase tracking-[.3em] text-leaf">Can't decide?</p>
      <h2 class="mt-2 font-display text-4xl sm:text-6xl font-semibold leading-none">Spin the <em class="text-chili">wok.</em></h2>
      <p class="mt-4 max-w-md text-ink/65">Pick a craving, hit spin, and let the kitchen gods choose. Order it or spin again, no judgement.</p>
      <div class="mt-6 flex flex-wrap gap-2">
        <button v-for="m in modes" :key="m.key" class="rounded-full border px-4 py-2 text-sm font-semibold transition"
          :class="mode === m.key ? 'border-chili bg-chili text-white' : 'border-ink/15 hover:border-chili'" @click="mode = m.key">{{ m.label }}</button>
      </div>
      <button class="btn-primary mt-6" :disabled="spinning" @click="spin">{{ spinning ? 'Spinning…' : result ? 'Spin again' : 'Spin!' }}</button>
    </div>
    <div class="relative">
      <div class="rounded-[32px] border-2 border-dashed border-leaf/40 bg-blush/60 p-5">
        <div class="mb-4 overflow-hidden rounded-2xl bg-ink px-4 py-3 text-center font-display text-xl text-paper" :class="spinning ? 'animate-pulse' : ''">
          {{ shown?.name || 'Your destiny awaits…' }}
        </div>
        <MenuCard v-if="result && !spinning" :item="result" @add="addItem" />
        <div v-else class="grid aspect-[4/3] place-items-center text-7xl">{{ spinning ? '🥘' : '🎲' }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { menuItems } = useMenu()
const { addItem } = useCart()
const modes = [{ key: 'thai', label: '🌶️ Thai' }, { key: 'western', label: '🍝 Western' }, { key: 'coffee', label: '☕ Coffee & tea' }]
const mode = ref('thai')
const spinning = ref(false)
const shown = ref(null)
const result = ref(null)
const pool = () => menuItems.filter((i) => (mode.value === 'coffee' ? i.category === 'drinks' && i.id < 85 : i.category === mode.value))
function spin() {
  const list = pool(); spinning.value = true; result.value = null
  let delay = 60, n = 0
  const run = () => {
    shown.value = list[Math.floor(Math.random() * list.length)]
    if (++n < 22) { delay += 9; setTimeout(run, delay) } else { result.value = shown.value; spinning.value = false }
  }
  run()
}
</script>
