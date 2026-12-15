<template>
  <div class="clip rounded-[36px] bg-wok p-6 text-paper sm:rounded-[44px] sm:p-12">
    <div class="pointer-events-none absolute inset-0 -z-10 transition-all duration-500"
      :style="{ background: `radial-gradient(${40 + heat * 12}% ${50 + heat * 12}% at 85% 110%, rgba(238,75,75,${0.25 + heat * 0.13}), transparent)` }" />
    <CurryLeaf class="absolute -top-4 left-0 h-28 w-28 rotate-[130deg] text-leaf/40" />
    <div class="relative grid gap-10 lg:grid-cols-12 lg:items-center">
      <div class="lg:col-span-5">
        <p class="eyebrow !text-leaf-light"><span class="th !text-paper">เผ็ดไหม</span><i />Heat dial</p>
        <h2 class="mt-4 font-display text-4xl font-semibold leading-[.95] sm:text-6xl">How brave<br>are you <em class="text-leaf-light">tonight?</em></h2>
        <div class="mt-8">
          <input v-model.number="heat" type="range" min="0" max="5" step="1" class="dial" aria-label="Spice level" />
          <div class="mt-3 flex justify-between text-xl"><span v-for="n in 6" :key="n" :class="n - 1 <= heat ? '' : 'opacity-25 grayscale'">{{ n === 1 ? '🥛' : '🌶️' }}</span></div>
          <p class="mt-4 font-display text-2xl italic">{{ labels[heat] }}</p>
        </div>
        <p class="mt-6 text-sm text-paper/70">Cool it down with <button class="text-left underline decoration-leaf-light underline-offset-4 hover:text-leaf-light" @click="addItem({ id: drink.id, name: drink.name, price: drink.price })">{{ drink.name }} (+RM{{ drink.price.toFixed(2) }})</button></p>
      </div>
      <div class="grid gap-4 sm:grid-cols-3 lg:col-span-7">
        <MenuCard v-for="it in picks" :key="it.id" :item="it" class="!text-ink" @add="addItem" />
      </div>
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
