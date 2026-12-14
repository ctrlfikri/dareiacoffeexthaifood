<template>
  <footer class="relative bg-wok text-paper overflow-hidden">
    <CurryLeaf class="absolute -right-10 -top-10 w-64 h-64 text-leaf/30 rotate-45" />
    <CurryLeaf class="absolute left-10 -bottom-16 w-48 h-48 text-leaf/20 -rotate-12" />
    <div class="relative mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
      <div class="md:col-span-2">
        <p class="font-display text-6xl sm:text-7xl leading-none">Dareia<span class="text-leaf-light">.</span></p>
        <p class="mt-2 tracking-[.3em] text-xs uppercase text-paper/60">Coffee × Thai Food</p>
        <p class="mt-6 max-w-sm text-paper/70 leading-relaxed">Western, local &amp; authentic Thai food, plus a proper cup of coffee. Farlim, Air Itam, Penang.</p>
      </div>
      <div>
        <h4 class="text-xs uppercase tracking-[.25em] text-leaf-light mb-4">Explore</h4>
        <ul class="space-y-2 text-paper/80">
          <li><NuxtLink to="/menu" class="hover:text-leaf-light">Menu</NuxtLink></li>
          <li><NuxtLink to="/booking" class="hover:text-leaf-light">Book a table / event</NuxtLink></li>
          <li><NuxtLink to="/about" class="hover:text-leaf-light">Our story</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h4 class="text-xs uppercase tracking-[.25em] text-leaf-light mb-4">Find us</h4>
        <p class="text-paper/80 text-sm leading-relaxed">Farlim, Air Itam<br>Penang<br>Daily 11AM – 10PM</p>
        <div class="mt-4 flex gap-4 text-sm">
          <a href="https://instagram.com/dareiacoffeexthaifood" target="_blank" rel="noopener" class="hover:text-leaf-light">Instagram</a>
          <a href="https://facebook.com/dareiacoffeexthaifood" target="_blank" rel="noopener" class="hover:text-leaf-light">Facebook</a>
          <a href="https://tiktok.com/@dareiacoffeexthaifood" target="_blank" rel="noopener" class="hover:text-leaf-light">TikTok</a>
        </div>
      </div>
    </div>
    <div class="relative border-t border-paper/10 py-5 text-center text-xs text-paper/40">© {{ new Date().getFullYear() }} Dareia Coffee x Thai Food</div>
  </footer>
</template>
