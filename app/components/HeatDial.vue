<template>
  <div class="relative overflow-hidden rounded-[40px] bg-wok p-6 sm:p-12 text-paper">
    <div class="pointer-events-none absolute inset-0 transition-all duration-500"
      :style="{ background: `radial-gradient(${30 + heat * 22}% ${40 + heat * 20}% at 85% 110%, rgba(238,75,75,${0.25 + heat * 0.13}), transparent)` }" />
    <CurryLeaf class="absolute -left-6 -top-6 h-32 w-32 rotate-[130deg] text-leaf/40" />
    <div class="relative">
      <p class="text-xs uppercase tracking-[.3em] text-leaf-light">Heat dial</p>
      <h2 class="mt-2 font-display text-4xl sm:text-6xl font-semibold leading-none">How brave<br>are you <em class="text-leaf-light">tonight?</em></h2>
      <div class="mt-8 max-w-xl">
        <input v-model.number="heat" type="range" min="0" max="5" step="1" class="dial" aria-label="Spice level" />
        <div class="mt-2 flex justify-between text-xl"><span v-for="n in 6" :key="n" :class="n - 1 <= heat ? '' : 'opacity-25 grayscale'">{{ n === 1 ? '🥛' : '🌶️' }}</span></div>
        <p class="mt-3 font-display text-2xl italic">{{ labels[heat] }}</p>
      </div>
      <div class="mt-8 grid gap-4 sm:grid-cols-3">
        <MenuCard v-for="it in picks" :key="it.id" :item="it" @add="addItem" />
      </div>
      <p class="mt-6 text-sm text-paper/70">Cool it down with <button class="underline decoration-leaf-light underline-offset-4 hover:text-leaf-light" @click="addItem({ id: drink.id, name: drink.name, price: drink.price })">{{ drink.name }} (+RM{{ drink.price.toFixed(2) }})</button></p>
    </div>
  </div>
</template>

<script setup>
const { byId } = useMenu()
const { addItem } = useCart()
const heat = ref(2)
const labels = ['Gentle as a latte', 'A little tingle', 'Warm and happy', 'Now we are talking', 'Sweat-on-the-brow hot', 'Wok on fire. Respect.']
const map = [[12, 35, 51], [17, 54, 40], [13, 16, 60], [10, 22, 41], [32, 52, 11], [33, 31, 50]]
const picks = computed(() => map[heat.value].map(byId))
const drink = computed(() => byId(heat.value >= 3 ? 80 : 81))
</script>

<style scoped>
.dial { -webkit-appearance: none; appearance: none; width: 100%; height: 10px; border-radius: 999px; background: linear-gradient(90deg, #8CBF5F, #F3C623, #EE4B4B, #D3202A); outline: none; }
.dial::-webkit-slider-thumb { -webkit-appearance: none; width: 34px; height: 34px; border-radius: 50%; background: #FFFAF5; border: 6px solid #D3202A; box-shadow: 0 6px 18px rgba(0,0,0,.4); cursor: grab; }
.dial::-moz-range-thumb { width: 22px; height: 22px; border-radius: 50%; background: #FFFAF5; border: 6px solid #D3202A; cursor: grab; }
</style>
