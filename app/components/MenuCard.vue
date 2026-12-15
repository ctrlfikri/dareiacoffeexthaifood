<template>
  <article class="group relative grid grid-cols-[6.5rem_1fr] overflow-hidden rounded-[26px] border border-ink/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-26px_rgba(211,32,42,.55)] sm:flex sm:flex-col sm:rounded-[30px]">
    <div class="ph relative m-2 overflow-hidden rounded-[20px] sm:aspect-[4/3] sm:rounded-[24px] sm:rounded-t-[999px]">
      <img v-if="item.image && !failed" :src="imageSrc" :alt="item.name" loading="lazy" @error="failed = true"
        class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div v-else class="grid h-full min-h-[6rem] place-items-center bg-blush text-4xl sm:text-5xl">{{ emoji }}</div>
      <span v-if="item.popular" class="absolute bottom-1.5 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-leaf px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white sm:block">Popular</span>
    </div>
    <div class="flex min-w-0 flex-1 flex-col px-3 pb-3 pt-2.5 sm:px-5 sm:pb-5 sm:pt-1">
      <div class="flex flex-wrap items-center gap-1.5">
        <span v-if="item.popular" class="rounded-full bg-leaf/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-leaf sm:hidden">Popular</span>
        <span v-if="item.spicy" class="rounded-full bg-chili/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-chili">🌶 เผ็ด Spicy</span>
      </div>
      <h3 class="mt-1 font-display text-[1.05rem] font-semibold leading-snug sm:text-lg">{{ item.name }}</h3>
      <p class="mt-1 flex-1 text-[13px] leading-snug text-ink/60 sm:text-sm">{{ item.desc }}</p>
      <div class="mt-3 flex items-end justify-between gap-2 border-t border-dashed border-ink/15 pt-3">
        <p class="font-display text-lg font-semibold leading-none text-chili">RM{{ item.price.toFixed(2) }}<span v-if="item.altPrice" class="ml-1 font-sans text-[11px] font-normal text-ink/40">/ {{ item.altPrice.toFixed(2) }}</span></p>
        <button class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-xl leading-none text-paper transition hover:bg-chili active:scale-90"
          :class="pop ? '!bg-leaf' : ''" aria-label="Add to order" @click="add">{{ pop ? '✓' : '+' }}</button>
      </div>
    </div>
  </article>
</template>

<script setup>
const props = defineProps({ item: { type: Object, required: true } })
const emit = defineEmits(['add'])
const failed = ref(false)
const pop = ref(false)
const imageSrc = computed(() => `/menu/${props.item.image}.webp`)
const emoji = computed(() => ({ thai: '🍜', western: '🍝', drinks: '☕', snacks: '🍟' }[props.item.category] || '🍽️'))
function add() {
  emit('add', { id: props.item.id, name: props.item.name, price: props.item.price })
  pop.value = true; setTimeout(() => (pop.value = false), 900)
}
</script>
