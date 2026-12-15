<template>
  <main>
    <!-- ═══ HERO ═══ -->
    <section ref="hero" class="clip pt-[calc(var(--header-h)+1.5rem)] pb-14 sm:pb-20 lg:pb-24" @pointermove="parallax">
      <p class="pointer-events-none absolute right-0 top-24 -z-10 select-none font-thai text-[34vw] font-black leading-none text-chili/[.05] sm:text-[24vw]">ต้มยำ</p>
      <CurryLeaf v-for="l in leaves" :key="l.k" class="leaf absolute -z-10 hidden text-leaf animate-sway sm:block" :style="l.style" />

      <div class="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div class="min-w-0 lg:col-span-7">
          <span class="chip border border-ink/10 bg-white/80 backdrop-blur">
            <i class="h-2 w-2 rounded-full" :class="open ? 'animate-pulse bg-leaf' : 'bg-chili'" />
            {{ status }}
          </span>
          <p class="mt-7 font-thai text-lg font-bold text-chili sm:text-xl">สวัสดีค่ะ · welcome to</p>
          <h1 class="mt-1 font-display text-[clamp(4.2rem,17vw,10rem)] font-semibold leading-[.82] tracking-tighter">Dareia<span class="text-chili">.</span></h1>
          <p class="mt-6 font-display text-2xl italic text-ink/80 sm:text-4xl">where <span class="text-chili">Thai fire</span> meets <span class="text-leaf">café calm.</span></p>
          <p class="lead mt-5">Authentic Thai plates, Western comfort and proper coffee, under one roof in Farlim, Air Itam, Penang.</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink to="/menu" class="btn-primary">Order now →</NuxtLink>
            <NuxtLink to="/booking" class="btn-outline">Book a table</NuxtLink>
          </div>
          <dl class="mt-10 grid max-w-lg grid-cols-3 divide-x divide-ink/10 border-t border-ink/10 pt-5">
            <div class="pr-3"><dt class="text-[10px] font-bold uppercase tracking-[.2em] text-leaf">Open</dt><dd class="mt-1 font-display text-lg leading-tight sm:text-xl">11AM–10PM</dd></div>
            <div class="px-3"><dt class="text-[10px] font-bold uppercase tracking-[.2em] text-leaf">Dishes</dt><dd class="mt-1 font-display text-lg leading-tight sm:text-xl">{{ menuItems.length }}+</dd></div>
            <div class="pl-3"><dt class="text-[10px] font-bold uppercase tracking-[.2em] text-leaf">From</dt><dd class="mt-1 font-display text-lg leading-tight text-chili sm:text-xl">RM{{ lowest }}</dd></div>
          </dl>
        </div>

        <!-- hero plate -->
        <div class="relative mx-auto w-full max-w-[26rem] lg:col-span-5 lg:max-w-none" :style="{ transform: 'translate(calc(var(--mx,0) * -10px), calc(var(--my,0) * -10px))' }">
          <div class="pattern mx-auto aspect-[4/5] w-[88%] bg-chili text-paper ogee" style="--po:.16" />
          <div class="absolute inset-x-[6%] bottom-0 top-[4%]">
            <Ogee src="/menu/33.webp" alt="Tom Yam Creamy Seafood" ratio="4 / 5" emoji="🍜" />
          </div>
          <svg viewBox="0 0 200 200" class="absolute left-0 top-[12%] h-28 w-28 animate-spin-slow text-leaf sm:h-32 sm:w-32" aria-hidden="true"><defs><path id="c" d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0" /></defs>
            <circle cx="100" cy="100" r="96" fill="#FFFAF5" /><circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" stroke-dasharray="2 5" stroke-width="1.4" />
            <text font-size="14" letter-spacing="3.2" fill="currentColor" font-weight="700"><textPath href="#c">BEST SELLER · CREAMY TOM YAM ·</textPath></text>
            <text x="100" y="118" text-anchor="middle" font-size="46" class="font-thai" fill="#D3202A" font-weight="900">ต้ม</text></svg>
          <div class="absolute bottom-6 right-0 animate-bob rounded-2xl bg-leaf px-4 py-3 font-display text-white shadow-xl" style="--r:-6deg">
            <p class="text-[10px] uppercase tracking-widest text-white/70">from</p><p class="text-2xl font-semibold leading-none">RM{{ lowest }}</p>
          </div>
          <div class="absolute right-2 top-[2%] flex flex-col items-center text-chili" aria-hidden="true">
            <span class="steam block h-6 w-1 rounded-full bg-chili/40" /><span class="steam block h-6 w-1 rounded-full bg-chili/40" style="animation-delay:-1s" />
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ MARQUEE ═══ -->
    <div class="overflow-hidden bg-chili py-4 text-paper" aria-hidden="true">
      <div class="flex w-max animate-marquee whitespace-nowrap font-display text-3xl italic sm:text-4xl">
        <span v-for="n in 2" :key="n" class="flex items-center">
          <span v-for="w in words" :key="w" class="mx-5 flex items-center gap-10"><span :class="/[฀-๿]/.test(w) ? 'font-thai not-italic' : ''">{{ w }}</span> <CurryLeaf class="h-6 w-6 text-leaf-light" /></span>
        </span>
      </div>
    </div>

    <!-- ═══ THREE WORLDS ═══ -->
    <section class="section">
      <div class="wrap">
        <SectionHead class="reveal" kicker="Pick your side" th="เลือกเลย" center>One roof, <em>three kitchens.</em></SectionHead>
        <div class="mt-12 grid gap-5 md:grid-cols-3">
          <NuxtLink v-for="w in worlds" :key="w.key" :to="`/menu?cat=${w.key}`" class="reveal pattern group relative flex min-h-[20rem] flex-col justify-between overflow-hidden rounded-[36px] p-7 text-paper transition duration-300 hover:-translate-y-1.5 sm:min-h-[24rem]" :class="w.bg" style="--po:.12">
            <div class="flex items-start justify-between">
              <span class="chip bg-paper/15 text-paper">{{ count(w.key) }} dishes</span>
              <span class="text-3xl transition group-hover:rotate-12">{{ w.icon }}</span>
            </div>
            <div>
              <p class="font-thai text-5xl font-black leading-tight sm:text-6xl">{{ w.th }}</p>
              <h3 class="mt-2 font-display text-3xl font-semibold">{{ w.title }}</h3>
              <p class="mt-2 max-w-xs text-sm text-paper/75">{{ w.desc }}</p>
              <span class="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em]">Explore <span class="transition group-hover:translate-x-1.5">→</span></span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ═══ BEST SELLERS 3D ═══ -->
    <section class="section clip bg-wok text-paper">
      <div class="pattern absolute inset-0 -z-10 text-paper" style="--po:.05" />
      <div class="wrap">
        <SectionHead class="reveal" kicker="The rotation" th="ขายดี" center light>Best sellers, <em class="!text-leaf-light">on repeat.</em></SectionHead>
        <div class="mt-8">
          <ClientOnly><BestsellerRing class="reveal" /><template #fallback><div class="h-[480px]" /></template></ClientOnly>
        </div>
      </div>
    </section>

    <!-- ═══ TODAY ═══ -->
    <section class="section bg-blush/60">
      <div class="wrap">
        <SectionHead class="reveal mb-10" kicker="Come back daily" th="ทุกวัน">A new reason <em>every day.</em></SectionHead>
        <ClientOnly><TodayPick class="reveal" /><template #fallback><div class="h-64" /></template></ClientOnly>
      </div>
    </section>

    <!-- ═══ HEAT DIAL ═══ -->
    <section class="section"><div class="wrap reveal"><HeatDial /></div></section>

    <!-- ═══ LUNCH SET ═══ -->
    <section class="pb-16 sm:pb-24">
      <div class="wrap">
        <div class="reveal grid items-center gap-8 rounded-[36px] border-2 border-chili p-6 sm:rounded-[44px] sm:p-10 lg:grid-cols-5 lg:gap-12">
          <div class="lg:col-span-2">
            <p class="eyebrow !text-chili"><span class="th">ชุดกลางวัน</span><i />Set lunch · daily 12–3PM</p>
            <p class="mt-4 font-display text-4xl font-semibold leading-none sm:text-5xl">{{ lunchLabel }}</p>
            <p class="mt-3 font-mono text-4xl text-leaf sm:text-5xl">{{ lunchClock }}</p>
          </div>
          <div class="lg:col-span-3">
            <div class="grid gap-3 sm:grid-cols-3">
              <div v-for="k in kombos" :key="k.n" class="ticket bg-blush px-5 py-6 text-center">
                <p class="text-[11px] font-bold uppercase tracking-[.25em] text-leaf">Kombo {{ k.n }}</p>
                <p class="mt-2 font-display text-4xl font-semibold text-chili">RM{{ k.p }}</p>
                <div class="lai mx-auto my-3 w-16 text-leaf/50" />
                <p class="text-sm text-ink/65">{{ k.d }}</p>
              </div>
            </div>
            <p class="mt-4 text-xs text-ink/55">Every combo includes Syrup Lime Iced or Black Tea Lime Iced.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ SPIN ═══ -->
    <section class="pb-16 sm:pb-24"><div class="wrap reveal"><SpinWok /></div></section>

    <!-- ═══ PASSPORT ═══ -->
    <section class="pb-16 sm:pb-24"><div class="wrap reveal"><ClientOnly><Passport /></ClientOnly></div></section>

    <!-- ═══ VISIT ═══ -->
    <section class="pb-16 sm:pb-24">
      <div class="wrap">
        <div class="clip pattern reveal rounded-[36px] bg-chili p-7 text-paper sm:rounded-[48px] sm:p-14" style="--po:.1">
          <CurryLeaf class="absolute bottom-3 left-3 h-36 w-36 rotate-45 text-leaf/50 sm:h-52 sm:w-52" />
          <div class="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p class="font-thai text-xl font-bold text-leaf-light">โต๊ะของคุณพร้อมแล้ว</p>
              <h2 class="mt-2 font-display text-5xl font-semibold leading-[.95] sm:text-7xl">Your table<br>is <em>waiting.</em></h2>
              <div class="mt-8 flex flex-wrap gap-3">
                <a href="https://wa.me/60198808724" target="_blank" rel="noopener" class="btn-light">WhatsApp us</a>
                <a href="https://www.google.com/maps/search/?api=1&query=Dareia+Coffee+x+Thai+Food+Farlim+Air+Itam+Penang" target="_blank" rel="noopener" class="btn-ghost">Get directions</a>
              </div>
            </div>
            <ul class="relative space-y-3 text-paper">
              <li class="flex items-center gap-4 rounded-3xl bg-wok/60 p-4 backdrop-blur"><span class="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paper/15 text-xl">📍</span><span><span class="block text-[11px] font-bold uppercase tracking-[.2em] text-leaf-light">Find us</span>Farlim, Air Itam, Penang</span></li>
              <li class="flex items-center gap-4 rounded-3xl bg-wok/60 p-4 backdrop-blur"><span class="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paper/15 text-xl">🕐</span><span><span class="block text-[11px] font-bold uppercase tracking-[.2em] text-leaf-light">Hours</span>Open daily · 11AM – 10PM</span></li>
              <li class="flex items-center gap-4 rounded-3xl bg-wok/60 p-4 backdrop-blur"><span class="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paper/15 text-xl">📞</span><span><span class="block text-[11px] font-bold uppercase tracking-[.2em] text-leaf-light">WhatsApp</span>+6019-8808724</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
const { menuItems } = useMenu()
const { now, secOfDay, hms } = useMyClock()
const hero = ref(null)
const lowest = computed(() => Math.min(...menuItems.filter((i) => i.category !== 'snacks' && i.price > 8).map((i) => i.price)).toFixed(2))
const words = ['Tom Yam', 'ต้มยำ', 'Spanish Latte', 'Pad Prik', 'ชาเย็น', 'Butter Prawns', 'Thai Milk Tea', 'ผัดพริก']
const kombos = [{ n: 'A', p: '12.90', d: 'Nasi + Drink' }, { n: 'B', p: '18.90', d: 'Chicken + Drink' }, { n: 'C', p: '19.90', d: 'Pasta + Drink' }]
const worlds = [
  { key: 'thai', th: 'ไทย', title: 'Thai Kitchen', icon: '🌶️', bg: 'bg-chili', desc: 'Tom Yam, wok-fired stir fries, fried rice and whole steamed fish.' },
  { key: 'western', th: 'ตะวันตก', title: 'Western Plates', icon: '🍗', bg: 'bg-leaf-dark', desc: 'Chicken chop, fish & chips and pasta, done with heart.' },
  { key: 'drinks', th: 'กาแฟ', title: 'Coffee & Tea', icon: '☕', bg: 'bg-wok', desc: 'Spanish latte, Thai milk tea and cooling lime drinks.' },
]
const count = (k) => menuItems.filter((i) => i.category === k).length
const leaves = [
  { w: 90, x: '2%', y: '16%', d: 26, r: 20 }, { w: 60, x: '46%', y: '8%', d: 40, r: -35 }, { w: 120, x: '88%', y: '58%', d: 18, r: 150 },
  { w: 50, x: '30%', y: '84%', d: 52, r: 70 },
].map((l, k) => ({ k, style: { width: l.w + 'px', height: l.w + 'px', left: l.x, top: l.y, '--r': l.r + 'deg', opacity: 0.5,
  translate: `calc(var(--mx,0) * ${l.d}px) calc(var(--my,0) * ${l.d}px)`, animationDelay: k * -1.3 + 's' } }))

function parallax(e) {
  const r = hero.value.getBoundingClientRect()
  hero.value.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5) * 2)
  hero.value.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5) * 2)
}

// live open status (Malaysia time, 11:00–22:00 daily)
const open = computed(() => now.value && secOfDay.value >= 39600 && secOfDay.value < 79200)
const status = computed(() => !now.value ? 'Daily · 11AM – 10PM' : open.value ? 'Open now · closes 10PM' : 'Closed · opens 11AM')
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
