<template>
  <main class="min-h-screen">
    <!-- HERO -->
    <section class="clip pattern pt-[calc(var(--header-h)+2.5rem)] pb-12 text-center text-leaf sm:pb-16" style="--po:.06">
      <div class="wrap">
        <p class="font-thai text-[clamp(2.6rem,11vw,7rem)] font-black leading-tight text-chili">เรื่องของเรา</p>
        <h1 class="h-display -mt-1 !text-ink">About <em>Dareia</em></h1>
        <p class="lead mx-auto mt-4 text-center">Where Thai passion meets Penang warmth. Every dish tells a story.</p>
        <div class="lai mx-auto mt-8 w-44 text-leaf/60" />
      </div>
    </section>

    <!-- STORY -->
    <section class="pb-16 sm:pb-24">
      <div class="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <Ogee src="/store.jpg" alt="Dareia storefront" ratio="4 / 5" emoji="☕" />
          <div class="absolute bottom-6 right-2 rotate-[-5deg] rounded-3xl bg-chili px-5 py-4 text-center text-white shadow-xl sm:right-0">
            <p class="font-display text-4xl font-semibold leading-none">100%</p>
            <p class="mt-1 text-[10px] font-bold uppercase tracking-[.2em] text-white/80">Authentic Thai</p>
          </div>
        </div>
        <div class="lg:col-span-7">
          <p class="eyebrow"><span class="th">เรื่องราว</span><i />Our story</p>
          <h2 class="h-display mt-4">Great food creates <em>connection.</em></h2>
          <div class="mt-7 max-w-xl space-y-4 text-lg leading-relaxed text-ink/70">
            <p class="first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:font-semibold first-letter:leading-[.8] first-letter:text-chili">Dareia Coffee x Thai Food was born from a simple belief: great food creates connection. Located in Farlim, Air Itam, we built a space where comfort meets culture.</p>
            <p>From bold Thai curries to comforting Western dishes and artisan coffee, every plate is crafted with intention, freshness, and heart.</p>
            <p>This isn’t just a restaurant. It’s a place where flavours, people, and stories come together.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- VALUES -->
    <section class="section clip bg-wok text-paper">
      <div class="pattern absolute inset-0 -z-10 text-paper" style="--po:.05" />
      <div class="wrap">
        <SectionHead kicker="What we stand for" th="สิ่งที่เรายึดมั่น" center light>Three promises, <em class="!text-leaf-light">every plate.</em></SectionHead>
        <div class="mt-12 grid gap-5 md:grid-cols-3">
          <article v-for="(val, i) in values" :key="val.title" class="reveal relative overflow-hidden rounded-[32px] border border-paper/15 bg-paper/[.06] p-7 backdrop-blur transition hover:bg-paper/10">
            <span class="font-thai text-7xl font-black leading-none text-leaf-light/30">{{ thaiNum[i] }}</span>
            <div class="mt-4 text-3xl">{{ val.icon }}</div>
            <h3 class="mt-3 font-display text-2xl font-semibold">{{ val.title }}</h3>
            <p class="mt-2 leading-relaxed text-paper/70">{{ val.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- WHAT WE SERVE -->
    <section class="section">
      <div class="wrap">
        <SectionHead kicker="What we serve" th="เมนูของเรา" center>Thai · Western · <em>Coffee · Comfort</em></SectionHead>
        <div class="mt-12 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-6">
          <div v-for="(cat, i) in foodCategories" :key="cat.name"
            class="reveal rounded-[28px] border border-ink/10 bg-white p-5 text-center transition hover:-translate-y-1.5 hover:border-chili/40 md:col-span-2"
            :class="i === 3 ? 'md:col-start-2' : ''">
            <div class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-blush text-3xl">{{ cat.icon }}</div>
            <p class="mt-4 font-display text-xl font-semibold">{{ cat.name }}</p>
            <p class="mt-1 text-xs leading-snug text-ink/50">{{ cat.examples }}</p>
          </div>
        </div>
        <div class="mt-10 text-center"><NuxtLink to="/menu" class="btn-primary">See the full menu →</NuxtLink></div>
      </div>
    </section>

    <!-- A DAY AT DAREIA -->
    <section class="section bg-blush/60">
      <div class="wrap grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <SectionHead kicker="Daily rhythm" th="หนึ่งวัน">A day at <em>Dareia.</em></SectionHead>
          <p class="lead mt-5">Open every day of the week. Come for lunch, stay for the coffee.</p>
        </div>
        <ol class="relative space-y-5 border-l-2 border-dashed border-leaf/40 pl-7 sm:pl-9 lg:col-span-7">
          <li v-for="s in day" :key="s.t" class="relative">
            <span class="absolute -left-[2.45rem] top-1 grid h-8 w-8 place-items-center rounded-full bg-chili sm:-left-[2.95rem]"><CurryLeaf class="h-4 w-4 text-paper" /></span>
            <div class="rounded-3xl bg-white p-5 shadow-sm">
              <p class="font-mono text-sm font-bold text-chili">{{ s.t }}</p>
              <p class="mt-1 font-display text-xl font-semibold">{{ s.title }}</p>
              <p class="mt-1 text-sm text-ink/60">{{ s.d }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- LOCATION -->
    <section class="section">
      <div class="wrap">
        <SectionHead kicker="Come find us" th="มาหาเรา" center>Farlim, <em>Air Itam.</em></SectionHead>
        <div class="mt-12 grid gap-5 md:grid-cols-3">
          <div v-for="c in contacts" :key="c.t" class="rounded-[32px] border border-ink/10 bg-white p-7 text-center">
            <div class="mx-auto grid h-14 w-14 place-items-center rounded-full bg-blush text-2xl">{{ c.i }}</div>
            <p class="mt-4 text-[11px] font-bold uppercase tracking-[.25em] text-leaf">{{ c.t }}</p>
            <p class="mt-2 font-display text-xl font-semibold leading-snug" v-html="c.v" />
          </div>
        </div>
      </div>
    </section>

    <!-- SOCIAL -->
    <section class="pb-16 sm:pb-24">
      <div class="wrap">
        <div class="clip pattern rounded-[36px] bg-chili p-8 text-center text-paper sm:rounded-[48px] sm:p-14" style="--po:.1">
          <CurryLeaf class="absolute -right-2 top-4 h-32 w-32 rotate-[30deg] text-leaf/50" />
          <p class="font-thai text-xl font-bold text-leaf-light">ติดตามเรา</p>
          <h2 class="mt-1 font-display text-4xl font-semibold leading-none sm:text-6xl">Follow our <em>journey.</em></h2>
          <p class="mx-auto mt-4 max-w-md text-paper/80">Behind the scenes, new dishes &amp; daily life at Dareia</p>
          <div class="relative mt-8 flex flex-wrap justify-center gap-3">
            <a v-for="s in socials" :key="s.name" :href="s.url" target="_blank" rel="noopener" class="group flex items-center gap-3 rounded-full bg-paper py-2 pl-2 pr-5 text-chili transition hover:bg-leaf hover:text-white">
              <span class="grid h-10 w-10 place-items-center rounded-full bg-chili text-xs font-bold text-white transition group-hover:bg-white group-hover:text-leaf">{{ s.short }}</span>
              <span class="text-sm font-bold uppercase tracking-wider">{{ s.name }}</span>
            </a>
          </div>
          <p class="mt-7 text-xs tracking-[.25em] text-paper/60">@dareiacoffeexthaifood</p>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
const thaiNum = ['๑', '๒', '๓']
const values = [
  { icon: '🌿', title: 'Fresh Ingredients', desc: 'We source fresh, quality ingredients daily. No shortcuts, only the real deal on every plate.' },
  { icon: '🤝', title: 'Genuine Warmth', desc: "You're not just a customer here. You're family. We treat every guest with the same love we put into our food." },
  { icon: '🌶️', title: 'Authentic Flavours', desc: 'Our recipes stay true to Thai roots. Bold, fragrant, and unapologetically flavourful.' },
]
const foodCategories = [
  { icon: '🌶️', name: 'Thai Food', examples: 'Tom Yam, Pad Prik, Tiga Rasa' },
  { icon: '🍗', name: 'Western', examples: 'Chicken chop, pasta, fish & chips' },
  { icon: '☕', name: 'Coffee', examples: 'Latte, Spanish latte, matcha' },
  { icon: '🧋', name: 'Tea & Drinks', examples: 'Cha Yen, Teh Susu, lime drinks' },
  { icon: '🥞', name: 'Tea Time', examples: 'Cucur udang, roti bakar & more' },
]
const day = [
  { t: '11:00', title: 'Doors open', d: 'Coffee machine on, woks heating up.' },
  { t: '12:00 – 15:00', title: 'Set lunch', d: 'Kombo A, B and C, each with an iced lime drink.' },
  { t: 'Afternoon', title: 'Tea time', d: 'Cucur udang, roti bakar and a slow cup of something.' },
  { t: '22:00', title: 'Doors close', d: 'See you tomorrow. Every day of the week.' },
]
const contacts = [
  { i: '📍', t: 'Location', v: 'Farlim, Air Itam,<br>Penang' },
  { i: '🕐', t: 'Hours', v: '11:00 AM – 10:00 PM<br>Daily' },
  { i: '📞', t: 'Contact', v: 'WhatsApp<br>+6019-8808724' },
]
const socials = [
  { name: 'Instagram', short: 'IG', url: 'https://instagram.com/dareiacoffeexthaifood' },
  { name: 'Facebook', short: 'FB', url: 'https://facebook.com/dareiacoffeexthaifood' },
  { name: 'TikTok', short: 'TT', url: 'https://tiktok.com/@dareiacoffeexthaifood' },
]
useHead({ title: 'Our Story — Dareia Coffee x Thai Food' })
</script>
