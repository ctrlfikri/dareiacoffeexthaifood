<template>
  <header class="fixed top-0 inset-x-0 z-50 transition-all duration-300" :class="scrolled ? 'py-2' : 'py-4'">
    <div class="mx-auto max-w-7xl px-3 sm:px-6">
      <div class="flex items-center justify-between rounded-full border px-4 sm:px-6 py-2.5 backdrop-blur-xl transition-all"
        :class="scrolled ? 'bg-paper/85 border-ink/10 shadow-[0_10px_40px_-18px_rgba(110,11,18,.45)]' : 'bg-paper/40 border-transparent'">
        <NuxtLink to="/" class="flex items-center gap-2" @click="open = false">
          <CurryLeaf class="w-6 h-6 text-leaf -rotate-12" />
          <span class="font-display text-xl font-semibold tracking-tight">Dareia<span class="text-chili">.</span></span>
        </NuxtLink>

        <nav class="hidden md:flex items-center gap-8">
          <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="nav-link">{{ l.label }}</NuxtLink>
        </nav>

        <div class="flex items-center gap-2">
          <button class="relative btn-primary !py-2 !px-4 text-xs" @click="openCart" aria-label="Open order">
            Order
            <span v-if="itemCount" class="grid place-items-center min-w-5 h-5 px-1 rounded-full bg-leaf text-white text-[11px]">{{ itemCount }}</span>
          </button>
          <button class="md:hidden w-10 h-10 grid place-items-center rounded-full border border-ink/15" @click="open = !open" aria-label="Menu">
            <span class="block w-4 h-px bg-ink relative before:absolute before:w-4 before:h-px before:bg-ink before:-top-1.5 after:absolute after:w-4 after:h-px after:bg-ink after:top-1.5" />
          </button>
        </div>
      </div>

      <Transition name="drop">
        <nav v-if="open" class="md:hidden mt-2 rounded-3xl bg-paper/95 backdrop-blur-xl border border-ink/10 p-5 flex flex-col gap-4">
          <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="nav-link text-base" @click="open = false">{{ l.label }}</NuxtLink>
        </nav>
      </Transition>
    </div>
  </header>
</template>

<script setup>
const { itemCount, openCart } = useCart()
const open = ref(false)
const scrolled = ref(false)
const links = [
  { to: '/', label: 'Home' }, { to: '/menu', label: 'Menu' },
  { to: '/booking', label: 'Book' }, { to: '/about', label: 'Our Story' },
]
onMounted(() => {
  const f = () => (scrolled.value = window.scrollY > 24)
  f(); window.addEventListener('scroll', f, { passive: true })
})
</script>

<style scoped>
.drop-enter-active, .drop-leave-active { transition: all .25s ease; }
.drop-enter-from, .drop-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
