<template>
  <div>
    <!-- shared Thai temple-window (ogee) clip shape, used via .ogee -->
    <svg width="0" height="0" class="absolute" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="ogee" clipPathUnits="objectBoundingBox">
          <path d="M0,1 L0,0.40 C0,0.24 0.30,0.20 0.40,0.11 C0.45,0.07 0.48,0.03 0.5,0 C0.52,0.03 0.55,0.07 0.60,0.11 C0.70,0.20 1,0.24 1,0.40 L1,1 Z" />
        </clipPath>
      </defs>
    </svg>
    <AppHeader />
    <NuxtPage />
    <CartDrawer />
    <AppFooter />
  </div>
</template>
