<template>
  <div class="grid items-center gap-10 md:grid-cols-2 md:gap-14">
    <div>
      <p class="eyebrow"><span class="th">เลือกไม่ถูก</span><i />Can't decide?</p>
      <h2 class="h-display mt-4">Spin the <em>wok.</em></h2>
      <p class="lead mt-5">Pick a craving, hit spin, and let the kitchen gods choose. Order it or spin again, no judgement.</p>
      <div class="mt-7 flex flex-wrap gap-2">
        <button v-for="m in modes" :key="m.key" class="rounded-full border-[1.5px] px-4 py-2 text-sm font-bold transition"
          :class="mode === m.key ? 'border-chili bg-chili text-white' : 'border-ink/15 hover:border-chili'" @click="mode = m.key">{{ m.label }}</button>
      </div>
      <button class="btn-primary mt-7" :disabled="spinning" @click="spin">{{ spinning ? 'Spinning…' : result ? 'Spin again' : 'Spin!' }}</button>
    </div>
    <div class="pattern rounded-[36px] border-2 border-dashed border-leaf/40 bg-blush/70 p-4 text-leaf sm:p-6">
      <div class="mb-4 overflow-hidden rounded-2xl bg-ink px-4 py-3.5 text-center font-display text-lg text-paper sm:text-xl" :class="spinning ? 'animate-pulse' : ''">
        <span class="block truncate">{{ shown?.name || 'Your destiny awaits…' }}</span>
      </div>
      <MenuCard v-if="result && !spinning" :item="result" class="!text-ink" @add="addItem" />
      <div v-else class="grid aspect-[4/3] place-items-center text-7xl">{{ spinning ? '🥘' : '🎲' }}</div>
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
