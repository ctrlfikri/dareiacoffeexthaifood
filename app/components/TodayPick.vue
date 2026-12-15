<template>
  <div class="grid gap-5 lg:grid-cols-5">
    <div class="clip lg:col-span-3 rounded-[36px] bg-leaf-dark p-7 text-paper sm:p-10">
      <CurryLeaf class="absolute bottom-4 right-4 h-44 w-44 rotate-[200deg] text-leaf-light/25 sm:h-56 sm:w-56" />
      <p class="eyebrow !text-leaf-light"><span class="th !text-paper">วันนี้</span><i />Today · {{ today.day }}</p>
      <h3 class="mt-4 font-display text-4xl font-semibold leading-none sm:text-6xl">{{ today.title }}</h3>
      <p class="mt-4 max-w-md text-paper/75">{{ today.blurb }}</p>
      <div class="relative mt-7 flex flex-wrap items-center gap-3">
        <span class="rounded-full bg-paper px-4 py-2.5 font-display text-base text-ink sm:text-lg">{{ pick.name }} · RM{{ pick.price.toFixed(2) }}</span>
        <button class="btn-primary" @click="addItem({ id: pick.id, name: pick.name, price: pick.price })">Add to order</button>
      </div>
      <p v-if="left" class="relative mt-7 text-sm text-paper/70">Tomorrow's pick drops in <span class="font-mono text-leaf-light">{{ left }}</span></p>
    </div>

    <div class="rounded-[36px] border border-ink/10 bg-white p-6 sm:p-7 lg:col-span-2">
      <p class="eyebrow !text-chili">This week's lineup</p>
      <ul class="mt-4 divide-y divide-dashed divide-ink/15">
        <li v-for="(d, i) in week" :key="d.day" class="flex items-center gap-3 py-3 text-sm" :class="i === dow ? 'font-semibold text-chili' : 'text-ink/70'">
          <span class="w-10 shrink-0 font-display text-base">{{ d.day }}</span>
          <span class="min-w-0 flex-1 truncate">{{ d.title }}</span>
          <span v-if="i === dow" class="shrink-0 rounded-full bg-chili px-2.5 py-0.5 text-[10px] font-bold text-white">TODAY</span>
          <span v-else-if="i === (dow + 1) % 7" class="shrink-0 text-[10px] font-bold uppercase tracking-wider text-leaf">Tomorrow</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
const { byId } = useMenu()
const { addItem } = useCart()
const { now, secOfDay, hms } = useMyClock()
// Editable weekly rotation (Mon → Sun). Change titles/blurbs/ids freely.
const week = [
  { day: 'Mon', title: 'Noodle Monday', id: 22, blurb: 'Start the week with a steaming bowl of Tom Yam noodles.' },
  { day: 'Tue', title: 'Tom Yam Tuesday', id: 32, blurb: 'Creamy, sour, spicy: the classic that built our following.' },
  { day: 'Wed', title: 'Wok Wednesday', id: 16, blurb: 'Pad Prik chicken straight off a roaring flame.' },
  { day: 'Thu', title: 'Thirsty Thursday', id: 75, blurb: 'Spanish Latte day. Sweet, silky, no apologies.' },
  { day: 'Fri', title: 'Fish Friday', id: 51, blurb: 'Steamed sea bass with lime. The weekend starts here.' },
  { day: 'Sat', title: 'Seafood Saturday', id: 54, blurb: 'Butter prawns for the whole table. Bring friends.' },
  { day: 'Sun', title: 'Slow Sunday', id: 12, blurb: 'Fragrant pandan chicken rice with a Thai milk tea.' },
]
const dow = computed(() => (now.value ? (now.value.getDay() + 6) % 7 : new Date().getDay() === 0 ? 6 : new Date().getDay() - 1))
const today = computed(() => week[dow.value])
const pick = computed(() => byId(today.value.id))
const left = computed(() => (now.value ? hms(86400 - secOfDay.value) : ''))
</script>
