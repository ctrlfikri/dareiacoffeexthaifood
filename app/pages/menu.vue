<template>
  <main class="pt-20 min-h-screen bg-paper">
    <!-- Page Hero -->
    <div class="page-hero">
      <div class="ornamental-line text-xs mb-4 justify-center max-w-xs mx-auto">
        <span class="tracking-[0.4em] text-chili/50 text-xs">DAREIA KITCHEN</span>
      </div>
      <h1 class="section-title text-3xl sm:text-5xl mb-3">Our Menu</h1>
      <p class="text-ink/50 font-sans text-sm max-w-sm mx-auto">
        Authentic Thai · Western Comfort · Artisan Coffee
      </p>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      <!-- ── Sticky filter bar ────────────────────────── -->
      <div class="sticky top-16 z-30 bg-paper/95 backdrop-blur py-4 mb-8 -mx-4 px-4 border-b border-chili/20">
        <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <!-- Category Tabs -->
          <div class="flex flex-wrap gap-2">
            <button
              v-for="cat in categories"
              :key="cat.key"
              :class="[
                'px-4 py-1.5 font-sans text-xs tracking-widest uppercase transition-all duration-200',
                activeCategory === cat.key
                  ? 'bg-chili text-white font-semibold'
                  : 'border border-chili/30 text-chili/70 hover:border-chili hover:text-chili',
              ]"
              @click="activeCategory = cat.key"
            >
              {{ cat.icon }} {{ cat.label }}
            </button>
          </div>

          <!-- Search + Cart -->
          <div class="flex items-center gap-3 w-full sm:w-auto">
            <input
              v-model="search"
              type="text"
              placeholder="Search dishes…"
              class="thai-input text-sm py-2 flex-1 sm:w-52"
            />
            <button
              class="relative btn-primary py-2 px-4 text-xs flex items-center gap-2 whitespace-nowrap"
              @click="openCart"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
              Cart
              <span v-if="itemCount > 0" class="bg-paper text-chili rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                {{ itemCount }}
              </span>
            </button>
          </div>
        </div>
      </div>

      <!-- ── Menu Grid ───────────────────────────────── -->
      <div v-if="filteredItems.length > 0">
        <!-- Section headings per category when "all" -->
        <template v-if="activeCategory === 'all' && !search">
          <div v-for="cat in categoriesWithItems" :key="cat.key" class="mb-14">
            <div class="flex items-center gap-4 mb-6">
              <span class="text-2xl">{{ cat.icon }}</span>
              <h2 class="section-title text-xl sm:text-2xl">{{ cat.label }}</h2>
              <div class="flex-1 h-px bg-chili/20" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <MenuCard
                v-for="item in itemsByCategory(cat.key)"
                :key="item.id"
                :item="item"
                @add="addItem"
              />
            </div>
          </div>
        </template>

        <!-- Flat grid for filtered/searched view -->
        <template v-else>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <MenuCard
              v-for="item in filteredItems"
              :key="item.id"
              :item="item"
              @add="addItem"
            />
          </div>
        </template>
      </div>

      <div v-else class="text-center py-20">
        <div class="text-5xl mb-4">🔍</div>
        <p class="text-ink/50 font-sans">No items found for "{{ search }}"</p>
        <button class="btn-outline mt-4 text-xs" @click="search = ''">Clear search</button>
      </div>

      <!-- ── Floating Cart CTA ──────────────────────── -->
      <Transition name="slide-up">
        <div
          v-if="itemCount > 0"
          class="fixed bottom-6 left-1/2 -translate-x-1/2 z-40"
        >
          <button
            class="flex items-center gap-4 bg-chili border border-chili/50 shadow-[0_8px_40px_rgba(0,0,0,0.6)] px-6 py-3 hover:bg-chili-light transition-colors"
            @click="openCart"
          >
            <svg class="w-5 h-5 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
            <span class="font-sans font-semibold text-white text-sm">
              {{ itemCount }} item{{ itemCount !== 1 ? 's' : '' }} &nbsp;·&nbsp;
              <span class="text-white/80">RM{{ cartTotal.toFixed(2) }}</span>
            </span>
            <span class="font-sans text-xs text-white/80 uppercase tracking-widest">View Order →</span>
          </button>
        </div>
      </Transition>

      <!-- ── Set Lunch Note ────────────────────────── -->
      <div class="mt-16 bg-primary/30 border border-chili/30 p-6 text-center">
        <p class="text-chili font-display tracking-widest text-sm mb-1">🌶️ SET LUNCH PROMO</p>
        <p class="text-ink/70 font-sans text-sm">
          Mon–Sun &nbsp;|&nbsp; 12PM–3PM &nbsp;|&nbsp;
          Kombo A (Nasi+Drinks) RM12.90 · Kombo B (Chicken+Drinks) RM18.90 · Kombo C (Pasta+Drinks) RM19.90
        </p>
        <p class="text-ink/40 font-sans text-xs mt-2">Each combo comes with Syrup Lime Iced or Black Tea Lime Iced (choose one!)</p>
      </div>
    </div>
  </main>
</template>

<script setup>
const { addItem, itemCount, cartTotal, openCart } = useCart()

const { menuItems, categories } = useMenu()
const search = ref('')
const activeCategory = ref('all')

const filteredItems = computed(() => {
  let items = menuItems
  if (activeCategory.value !== 'all') {
    items = items.filter((i) => i.category === activeCategory.value)
  }
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    items = items.filter((i) => i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q))
  }
  return items
})

const categoriesWithItems = computed(() =>
  categories.filter((c) => c.key !== 'all' && menuItems.some((i) => i.category === c.key))
)

function itemsByCategory(catKey) {
  return menuItems.filter((i) => i.category === catKey)
}
</script>

<style scoped>
.slide-up-enter-active, .slide-up-leave-active {
  transition: all 0.3s ease;
}
.slide-up-enter-from, .slide-up-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(20px);
}
</style>
