<template>
  <article class="group relative flex flex-col overflow-hidden rounded-[28px] bg-white border border-ink/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_rgba(211,32,42,.5)]">
    <div class="relative aspect-[4/3] m-2 overflow-hidden rounded-[22px] ph">
      <img v-if="item.image && !failed" :src="imageSrc" :alt="item.name" loading="lazy" @error="failed = true"
        class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div v-else class="grid h-full place-items-center text-5xl opacity-70">{{ emoji }}</div>
      <div class="absolute top-2 left-2 flex gap-1.5">
        <span v-if="item.popular" class="rounded-full bg-leaf px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Popular</span>
        <span v-if="item.spicy" class="rounded-full bg-chili px-2.5 py-0.5 text-[10px] font-bold text-white">🌶 Spicy</span>
      </div>
    </div>
    <div class="flex flex-1 flex-col px-4 pb-4 pt-1">
      <h3 class="font-display text-lg font-semibold leading-snug">{{ item.name }}</h3>
      <p class="mt-1 flex-1 text-sm text-ink/60 leading-snug">{{ item.desc }}</p>
      <div class="mt-4 flex items-center justify-between">
        <p class="font-semibold text-chili">RM{{ item.price.toFixed(2) }}<span v-if="item.altPrice" class="text-xs text-ink/40"> / {{ item.altPrice.toFixed(2) }}</span></p>
        <button class="grid h-9 w-9 place-items-center rounded-full bg-ink text-paper text-xl leading-none transition hover:bg-chili active:scale-90"
          aria-label="Add to order" @click="$emit('add', { id: item.id, name: item.name, price: item.price })">+</button>
      </div>
    </div>
  </article>
</template>

<script setup>
const props = defineProps({ item: { type: Object, required: true } })
defineEmits(['add'])
const failed = ref(false)
const imageSrc = computed(() => `/menu/${props.item.image}.webp`)
const emoji = computed(() => ({ thai: '🍜', western: '🍝', drinks: '☕', snacks: '🍟' }[props.item.category] || '🍽️'))
</script>
