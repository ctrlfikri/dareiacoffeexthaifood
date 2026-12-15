<template>
  <footer class="clip bg-wok text-paper">
    <div class="lai text-leaf-light/60" aria-hidden="true" />
    <CurryLeaf class="absolute right-4 top-10 h-40 w-40 rotate-45 text-leaf/25 sm:h-56 sm:w-56" />
    <div class="wrap relative grid gap-12 py-16 md:grid-cols-12">
      <div class="md:col-span-5">
        <p class="font-thai text-lg text-leaf-light">ยินดีต้อนรับ</p>
        <p class="mt-1 font-display text-[clamp(3.5rem,9vw,6rem)] font-semibold leading-none">Dareia<span class="text-leaf-light">.</span></p>
        <p class="mt-2 text-xs uppercase tracking-[.3em] text-paper/60">Coffee × Thai Food</p>
        <p class="mt-6 max-w-sm leading-relaxed text-paper/70">Western, local &amp; authentic Thai food, plus a proper cup of coffee. Farlim, Air Itam, Penang.</p>
      </div>
      <div class="md:col-span-3 md:col-start-7">
        <h4 class="mb-4 text-xs font-bold uppercase tracking-[.25em] text-leaf-light">Explore</h4>
        <ul class="space-y-2.5 text-paper/85">
          <li><NuxtLink to="/menu" class="transition hover:text-leaf-light">Menu <span class="font-thai text-xs text-paper/40">เมนู</span></NuxtLink></li>
          <li><NuxtLink to="/booking" class="transition hover:text-leaf-light">Book a table / event <span class="font-thai text-xs text-paper/40">จองโต๊ะ</span></NuxtLink></li>
          <li><NuxtLink to="/about" class="transition hover:text-leaf-light">Our story <span class="font-thai text-xs text-paper/40">เรื่องของเรา</span></NuxtLink></li>
        </ul>
      </div>
      <div class="md:col-span-3">
        <h4 class="mb-4 text-xs font-bold uppercase tracking-[.25em] text-leaf-light">Find us</h4>
        <p class="text-sm leading-relaxed text-paper/85">Farlim, Air Itam<br>Penang<br>Daily 11AM – 10PM</p>
        <div class="mt-5 flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wider">
          <a href="https://instagram.com/dareiacoffeexthaifood" target="_blank" rel="noopener" class="rounded-full border border-paper/25 px-3.5 py-1.5 transition hover:bg-paper hover:text-wok">Instagram</a>
          <a href="https://facebook.com/dareiacoffeexthaifood" target="_blank" rel="noopener" class="rounded-full border border-paper/25 px-3.5 py-1.5 transition hover:bg-paper hover:text-wok">Facebook</a>
          <a href="https://tiktok.com/@dareiacoffeexthaifood" target="_blank" rel="noopener" class="rounded-full border border-paper/25 px-3.5 py-1.5 transition hover:bg-paper hover:text-wok">TikTok</a>
        </div>
      </div>
    </div>
    <div class="relative border-t border-paper/10 py-5">
      <div class="wrap flex flex-col items-center justify-between gap-1 text-xs text-paper/45 sm:flex-row">
        <span>© {{ new Date().getFullYear() }} Dareia Coffee x Thai Food</span>
        <span class="font-thai">ขอบคุณที่มา · see you again</span>
      </div>
    </div>
  </footer>
</template>
