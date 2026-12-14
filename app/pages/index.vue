<template>
  <main>
    <!-- ═══ HERO ═══ -->
    <section ref="hero" class="relative min-h-[100svh] overflow-hidden pt-28 pb-16" @pointermove="parallax">
      <!-- watermark Thai word -->
      <p class="pointer-events-none absolute -left-6 top-24 select-none font-display text-[26vw] font-black leading-none text-chili/[.06]">ต้มยำ</p>
      <!-- parallax curry leaves -->
      <CurryLeaf v-for="l in leaves" :key="l.k" class="leaf absolute text-leaf animate-sway" :style="l.style" />

      <div class="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <span class="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-1.5 text-xs font-semibold backdrop-blur">
            <i class="h-2 w-2 rounded-full" :class="open ? 'bg-leaf animate-pulse' : 'bg-chili'" />
            {{ status }}
          </span>
          <h1 class="mt-6 font-display text-[19vw] font-semibold leading-[.8] tracking-tighter sm:text-[13vw] lg:text-[9.5rem]">
            Dareia<span class="text-chili">.</span>
          </h1>
          <p class="mt-6 font-display text-2xl italic text-ink/80 sm:text-4xl">where <span class="text-chili">Thai fire</span> meets <span class="text-leaf">café calm.</span></p>
          <p class="mt-4 max-w-lg text-ink/65">Authentic Thai plates, Western comfort and proper coffee, under one roof in Farlim, Air Itam, Penang.</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink to="/menu" class="btn-primary">Order now →</NuxtLink>
            <NuxtLink to="/booking" class="btn-outline">Book a table</NuxtLink>
          </div>
        </div>

        <!-- hero plate -->
        <div class="relative mx-auto aspect-square w-full max-w-md lg:col-span-5" :style="{ transform: `translate(calc(var(--mx,0) * -14px), calc(var(--my,0) * -14px))` }">
          <div class="absolute inset-0 rounded-full bg-chili" />
          <div class="absolute inset-[7%] overflow-hidden rounded-full border-[10px] border-paper shadow-[0_40px_80px_-30px_rgba(110,11,18,.7)] ph">
            <img v-if="!heroFail" src="/menu/33.webp" alt="Tom Yam Creamy Seafood" class="h-full w-full object-cover" @error="heroFail = true" />
            <span v-else class="grid h-full place-items-center text-8xl">🍜</span>
          </div>
          <svg viewBox="0 0 200 200" class="absolute inset-0 animate-spin-slow text-paper"><defs><path id="c" d="M100 100m-92 0a92 92 0 1 1 184 0a92 92 0 1 1-184 0" /></defs>
            <text font-size="10.5" letter-spacing="3.4" fill="currentColor" font-weight="700"><textPath href="#c">BEST SELLER · CREAMY TOM YAM · BEST SELLER · CREAMY TOM YAM ·</textPath></text></svg>
          <div class="absolute -bottom-3 -left-3 rotate-[-8deg] rounded-2xl bg-leaf px-4 py-3 font-display text-white shadow-xl">
            <p class="text-xs uppercase tracking-widest text-white/70">from</p><p class="text-2xl font-semibold">RM{{ lowest }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ MARQUEE ═══ -->
    <div class="relative -rotate-1 overflow-hidden bg-chili py-4 text-paper">
      <div class="flex w-max animate-marquee whitespace-nowrap font-display text-3xl italic sm:text-4xl">
        <span v-for="n in 2" :key="n" class="flex items-center">
          <span v-for="w in words" :key="w" class="mx-6 flex items-center gap-12">{{ w }} <CurryLeaf class="h-6 w-6 text-leaf-light" /></span>
        </span>
      </div>
    </div>

    <!-- ═══ BEST SELLERS 3D ═══ -->
    <section class="relative overflow-hidden px-5 py-24 sm:px-8">
      <div class="mx-auto max-w-7xl">
        <div class="reveal mb-6 text-center">
          <p class="text-xs uppercase tracking-[.3em] text-leaf">The rotation</p>
          <h2 class="mt-2 font-display text-5xl font-semibold sm:text-7xl">Best sellers, <em class="text-chili">on repeat.</em></h2>
        </div>
        <ClientOnly><BestsellerRing class="reveal" /><template #fallback><div class="h-[480px]" /></template></ClientOnly>
      </div>
    </section>

    <!-- ═══ TODAY ═══ -->
    <section class="bg-blush/60 px-5 py-24 sm:px-8">
      <div class="mx-auto max-w-7xl">
        <div class="reveal mb-10"><p class="text-xs uppercase tracking-[.3em] text-leaf">Come back daily</p>
          <h2 class="mt-2 font-display text-5xl font-semibold sm:text-6xl">A new reason <em class="text-chili">every day.</em></h2></div>
        <ClientOnly><TodayPick class="reveal" /><template #fallback><div class="h-64" /></template></ClientOnly>
      </div>
    </section>

    <!-- ═══ HEAT DIAL ═══ -->
    <section class="px-5 py-24 sm:px-8"><div class="reveal mx-auto max-w-7xl"><HeatDial /></div></section>

    <!-- ═══ LUNCH SET ═══ -->
    <section class="px-5 sm:px-8">
      <div class="reveal mx-auto grid max-w-7xl items-center gap-6 rounded-[40px] border-2 border-chili p-8 sm:p-12 md:grid-cols-5">
        <div class="md:col-span-2">
          <p class="text-xs uppercase tracking-[.3em] text-chili">Set lunch · daily 12–3PM</p>
          <p class="mt-2 font-display text-4xl font-semibold leading-none sm:text-5xl">{{ lunchLabel }}</p>
          <p class="mt-3 font-mono text-3xl text-leaf">{{ lunchClock }}</p>
        </div>
        <div class="grid gap-3 sm:grid-cols-3 md:col-span-3">
          <div v-for="k in kombos" :key="k.n" class="rounded-3xl bg-blush p-5 text-center">
            <p class="text-xs uppercase tracking-widest text-leaf">Kombo {{ k.n }}</p>
            <p class="mt-1 font-display text-3xl font-semibold text-chili">RM{{ k.p }}</p>
            <p class="mt-1 text-sm text-ink/60">{{ k.d }}</p>
          </div>
          <p class="text-xs text-ink/50 sm:col-span-3">Every combo includes Syrup Lime Iced or Black Tea Lime Iced.</p>
        </div>
      </div>
    </section>

    <!-- ═══ SPIN ═══ -->
    <section class="px-5 py-24 sm:px-8"><div class="reveal mx-auto max-w-6xl"><SpinWok /></div></section>

    <!-- ═══ PASSPORT ═══ -->
    <section class="px-5 pb-24 sm:px-8"><div class="reveal mx-auto max-w-6xl"><ClientOnly><Passport /></ClientOnly></div></section>

    <!-- ═══ VISIT ═══ -->
    <section class="px-5 pb-24 sm:px-8">
      <div class="reveal mx-auto max-w-7xl overflow-hidden rounded-[48px] bg-chili p-10 text-center text-paper sm:p-16 relative">
        <CurryLeaf class="absolute -left-10 -bottom-10 h-56 w-56 rotate-45 text-leaf/50" />
        <CurryLeaf class="absolute -right-8 -top-8 h-48 w-48 -rotate-[30deg] text-leaf/50" />
        <h2 class="relative font-display text-5xl font-semibold leading-none sm:text-7xl">Your table<br>is <em>waiting.</em></h2>
        <p class="relative mx-auto mt-5 max-w-md text-paper/80">Farlim, Air Itam, Penang · Open daily 11AM – 10PM</p>
        <div class="relative mt-8 flex flex-wrap justify-center gap-3">
          <a :href="`https://wa.me/60198808724`" target="_blank" rel="noopener" class="rounded-full bg-paper px-7 py-3.5 font-semibold uppercase tracking-wider text-chili transition hover:bg-leaf hover:text-white">WhatsApp us</a>
          <a href="https://www.google.com/maps/search/?api=1&query=Dareia+Coffee+x+Thai+Food+Farlim+Air+Itam+Penang" target="_blank" rel="noopener" class="rounded-full border-2 border-paper px-7 py-3 font-semibold uppercase tracking-wider transition hover:bg-paper hover:text-chili">Get directions</a>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
const { menuItems } = useMenu()
const { now, secOfDay, hms } = useMyClock()
const hero = ref(null)
const heroFail = ref(false)
const lowest = computed(() => Math.min(...menuItems.filter((i) => i.category !== 'snacks' && i.price > 8).map((i) => i.price)).toFixed(2))
const words = ['Tom Yam', 'ต้มยำ', 'Spanish Latte', 'Pad Prik', 'ชาเย็น', 'Butter Prawns', 'Thai Milk Tea', 'ผัดพริก']
const kombos = [{ n: 'A', p: '12.90', d: 'Nasi + Drink' }, { n: 'B', p: '18.90', d: 'Chicken + Drink' }, { n: 'C', p: '19.90', d: 'Pasta + Drink' }]
const leaves = [
  { w: 90, x: '4%', y: '16%', d: 26, r: 20 }, { w: 60, x: '46%', y: '8%', d: 40, r: -35 }, { w: 120, x: '90%', y: '62%', d: 18, r: 150 },
  { w: 50, x: '30%', y: '82%', d: 52, r: 70 }, { w: 70, x: '62%', y: '90%', d: 34, r: -110 },
].map((l, k) => ({ k, style: { width: l.w + 'px', height: l.w + 'px', left: l.x, top: l.y, '--r': l.r + 'deg', opacity: 0.85,
  translate: `calc(var(--mx,0) * ${l.d}px) calc(var(--my,0) * ${l.d}px)`, animationDelay: k * -1.3 + 's' } }))

function parallax(e) {
  const r = hero.value.getBoundingClientRect()
  hero.value.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5) * 2)
  hero.value.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5) * 2)
}

// live open status (Malaysia time, 11:00–22:00 daily)
const open = computed(() => now.value && secOfDay.value >= 39600 && secOfDay.value < 79200)
const status = computed(() => !now.value ? 'Daily · 11AM – 10PM' : open.value ? `Open now · closes 10PM` : 'Closed · opens 11AM')
// lunch window 12:00–15:00
const lunchLabel = computed(() => !now.value ? 'Set lunch deals' : secOfDay.value >= 43200 && secOfDay.value < 54000 ? 'Ends in' : 'Next set lunch in')
const lunchClock = computed(() => {
  if (!now.value) return '--:--:--'
  const s = secOfDay.value
  return hms(s >= 43200 && s < 54000 ? 54000 - s : s < 43200 ? 43200 - s : 86400 - s + 43200)
})

useHead({ title: 'Dareia Coffee x Thai Food — Penang' })
</script>

<style scoped>
.leaf { transition: translate .25s ease-out; }
</style>
