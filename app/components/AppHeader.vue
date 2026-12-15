<template>
  <header class="fixed inset-x-0 top-0 z-50 pt-[max(.6rem,env(safe-area-inset-top))] transition-all duration-300">
    <div class="wrap">
      <div class="flex items-center justify-between gap-3 rounded-full border px-3 py-2 backdrop-blur-xl transition-all duration-300 sm:px-5"
        :class="scrolled ? 'border-ink/10 bg-paper/90 shadow-[0_14px_40px_-20px_rgba(110,11,18,.55)]' : 'border-ink/5 bg-paper/60'">
        <NuxtLink to="/" class="flex min-w-0 items-center gap-2.5" @click="open = false">
          <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-chili">
            <CurryLeaf class="h-5 w-5 -rotate-12 text-paper" />
          </span>
          <span class="flex min-w-0 flex-col leading-none">
            <span class="font-display text-xl font-semibold tracking-tight">Dareia<span class="text-chili">.</span></span>
            <span class="mt-0.5 hidden truncate font-thai text-[10px] text-leaf min-[380px]:block">กาแฟ · อาหารไทย</span>
          </span>
        </NuxtLink>

        <nav class="hidden items-center gap-9 md:flex" aria-label="Main">
          <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="nav-link">{{ l.label }}</NuxtLink>
        </nav>

        <div class="flex shrink-0 items-center gap-2">
          <button class="btn-primary relative !px-4 !py-2.5 !text-[11px]" aria-label="Open your order" @click="openCart">
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>
            <span class="hidden min-[400px]:inline">Order</span>
            <span v-if="itemCount" class="grid h-5 min-w-5 place-items-center rounded-full bg-leaf px-1 text-[11px] leading-none text-white">{{ itemCount }}</span>
          </button>
          <button class="grid h-10 w-10 place-items-center rounded-full border border-ink/15 md:hidden" :aria-expanded="open" aria-label="Toggle menu" @click="open = !open">
            <span class="relative block h-px w-4 bg-ink transition" :class="open ? 'bg-transparent' : ''">
              <span class="absolute left-0 h-px w-4 bg-ink transition" :class="open ? 'top-0 rotate-45' : '-top-1.5'" />
              <span class="absolute left-0 h-px w-4 bg-ink transition" :class="open ? 'top-0 -rotate-45' : 'top-1.5'" />
            </span>
          </button>
        </div>
      </div>

      <Transition name="drop">
        <nav v-if="open" class="pattern mt-2 overflow-hidden rounded-[28px] border border-ink/10 bg-paper/95 p-3 text-leaf backdrop-blur-xl md:hidden" aria-label="Mobile">
          <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="flex items-baseline justify-between rounded-2xl px-4 py-3.5 text-ink transition hover:bg-blush" active-class="!bg-blush !text-chili" @click="open = false">
            <span class="font-display text-2xl font-semibold">{{ l.label }}</span>
            <span class="font-thai text-sm text-leaf">{{ l.th }}</span>
          </NuxtLink>
        </nav>
      </Transition>
    </div>
  </header>
</template>

<script setup>
const { itemCount, openCart } = useCart()
const route = useRoute()
const open = ref(false)
const scrolled = ref(false)
const links = [
  { to: '/', label: 'Home', th: 'หน้าแรก' }, { to: '/menu', label: 'Menu', th: 'เมนู' },
  { to: '/booking', label: 'Book', th: 'จองโต๊ะ' }, { to: '/about', label: 'Our Story', th: 'เรื่องของเรา' },
]
watch(() => route.path, () => (open.value = false))
onMounted(() => {
  const f = () => (scrolled.value = window.scrollY > 24)
  f(); window.addEventListener('scroll', f, { passive: true })
})
</script>

<style scoped>
.drop-enter-active, .drop-leave-active { transition: all .25s ease; }
.drop-enter-from, .drop-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
