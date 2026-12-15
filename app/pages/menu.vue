<template>
  <main class="min-h-screen">
    <!-- Page hero -->
    <section class="clip pattern pt-[calc(var(--header-h)+2.5rem)] pb-12 text-center text-leaf sm:pb-16" style="--po:.06">
      <div class="wrap">
        <p class="font-thai text-[clamp(3.2rem,14vw,8rem)] font-black leading-none text-chili">เมนู</p>
        <h1 class="h-display -mt-1 !text-ink">Our <em>Menu</em></h1>
        <p class="lead mx-auto mt-4 text-center">Authentic Thai · Western comfort · Artisan coffee</p>
        <div class="lai mx-auto mt-8 w-44 text-leaf/60" />
      </div>
    </section>

    <div class="wrap pb-20">
      <!-- Sticky filter bar -->
      <div class="sticky top-[var(--header-h)] z-30 -mx-[1.25rem] mb-8 border-b border-ink/10 bg-paper/92 px-[1.25rem] py-3 backdrop-blur-lg sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div class="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1">
            <button v-for="cat in categories" :key="cat.key" type="button"
              class="shrink-0 rounded-full border-[1.5px] px-4 py-2 text-xs font-bold uppercase tracking-wider transition"
              :class="activeCategory === cat.key ? 'border-chili bg-chili text-white shadow-md' : 'border-ink/15 text-ink/70 hover:border-chili hover:text-chili'"
              @click="activeCategory = cat.key">
              {{ cat.icon }} {{ cat.label }}
            </button>
          </div>
          <div class="relative flex items-center gap-2">
            <svg class="pointer-events-none absolute left-4 h-4 w-4 text-ink/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <input v-model="search" type="search" placeholder="Search dishes…" class="thai-input !rounded-full !py-2.5 !pl-10 text-sm lg:w-64" />
            <button class="btn-primary relative !px-4 !py-2.5 !text-[11px]" @click="openCart">
              Cart <span v-if="itemCount > 0" class="grid h-5 min-w-5 place-items-center rounded-full bg-paper px-1 text-[11px] text-chili">{{ itemCount }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Grid -->
      <div v-if="filteredItems.length > 0">
        <template v-if="activeCategory === 'all' && !search">
          <section v-for="cat in categoriesWithItems" :key="cat.key" class="mb-14 sm:mb-16">
            <div class="mb-6 flex items-end gap-4">
              <div>
                <p class="font-thai text-lg font-bold text-chili">{{ cat.th }}</p>
                <h2 class="font-display text-3xl font-semibold leading-none sm:text-4xl">{{ cat.label }}</h2>
              </div>
              <div class="lai mb-2 hidden min-w-0 flex-1 text-leaf/40 sm:block" />
              <span class="chip mb-1 ml-auto bg-blush text-leaf sm:ml-0">{{ itemsByCategory(cat.key).length }}</span>
            </div>
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              <MenuCard v-for="item in itemsByCategory(cat.key)" :key="item.id" :item="item" @add="addItem" />
            </div>
          </section>
        </template>
        <div v-else class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          <MenuCard v-for="item in filteredItems" :key="item.id" :item="item" @add="addItem" />
        </div>
      </div>

      <div v-else class="py-24 text-center">
        <div class="mx-auto grid h-24 w-24 place-items-center rounded-full bg-blush text-4xl">🔍</div>
        <p class="mt-5 font-display text-2xl">Nothing matches "{{ search }}"</p>
        <button class="btn-outline mt-5" @click="search = ''">Clear search</button>
      </div>

      <!-- Set lunch -->
      <aside class="clip pattern mt-6 rounded-[36px] bg-wok p-7 text-paper sm:p-12" style="--po:.08">
        <div class="relative grid items-center gap-8 lg:grid-cols-5">
          <div class="lg:col-span-2">
            <p class="eyebrow !text-leaf-light"><span class="th !text-paper">ชุดกลางวัน</span><i />Set lunch promo</p>
            <h2 class="mt-3 font-display text-4xl font-semibold leading-none sm:text-5xl">Mon–Sun<br><em class="text-leaf-light">12PM – 3PM</em></h2>
          </div>
          <div class="lg:col-span-3">
            <div class="grid gap-3 sm:grid-cols-3">
              <div v-for="k in kombos" :key="k.n" class="ticket bg-paper px-5 py-5 text-center text-ink">
                <p class="text-[11px] font-bold uppercase tracking-[.25em] text-leaf">Kombo {{ k.n }}</p>
                <p class="mt-1 font-display text-3xl font-semibold text-chili">RM{{ k.p }}</p>
                <p class="mt-1 text-sm text-ink/60">{{ k.d }}</p>
              </div>
            </div>
            <p class="mt-4 text-xs text-paper/60">Each combo comes with Syrup Lime Iced or Black Tea Lime Iced (choose one!)</p>
          </div>
        </div>
      </aside>

      <!-- Floating cart -->
      <Transition name="slide-up">
        <div v-if="itemCount > 0" class="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-4">
          <button class="flex max-w-full items-center gap-3 rounded-full bg-ink py-2.5 pl-5 pr-2.5 text-paper shadow-[0_20px_50px_-12px_rgba(42,14,16,.7)] transition hover:bg-wok sm:gap-4" @click="openCart">
            <span class="text-sm font-semibold">{{ itemCount }} item{{ itemCount !== 1 ? 's' : '' }} <span class="text-paper/50">·</span> RM{{ cartTotal.toFixed(2) }}</span>
            <span class="rounded-full bg-chili px-4 py-2 text-[11px] font-bold uppercase tracking-widest">View order →</span>
          </button>
        </div>
      </Transition>
    </div>
  </main>
</template>

<script setup>
const { addItem, itemCount, cartTotal, openCart } = useCart()
const { menuItems, categories } = useMenu()
const route = useRoute()
const search = ref('')
const activeCategory = ref(categories.some((c) => c.key === route.query.cat) ? route.query.cat : 'all')
const kombos = [{ n: 'A', p: '12.90', d: 'Nasi + Drink' }, { n: 'B', p: '18.90', d: 'Chicken + Drink' }, { n: 'C', p: '19.90', d: 'Pasta + Drink' }]

const filteredItems = computed(() => {
  let items = menuItems
  if (activeCategory.value !== 'all') items = items.filter((i) => i.category === activeCategory.value)
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    items = items.filter((i) => i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q))
  }
  return items
})
const categoriesWithItems = computed(() => categories.filter((c) => c.key !== 'all' && menuItems.some((i) => i.category === c.key)))
const itemsByCategory = (k) => menuItems.filter((i) => i.category === k)

useHead({ title: 'Menu — Dareia Coffee x Thai Food' })
</script>

<style scoped>
.slide-up-enter-active, .slide-up-leave-active { transition: all .3s ease; }
.slide-up-enter-from, .slide-up-leave-to { opacity: 0; transform: translateY(20px); }
</style>
