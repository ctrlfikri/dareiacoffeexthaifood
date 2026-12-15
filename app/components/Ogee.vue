<template>
  <!-- Thai temple-window photo frame. Drop-shadow sits on the wrapper because clip-path cuts box-shadow. -->
  <div class="ogee-wrap" :style="{ aspectRatio: ratio }">
    <div class="ogee h-full w-full bg-paper p-[6px]">
      <div class="ogee ph relative h-full w-full overflow-hidden">
        <img v-if="src && !failed" :src="src" :alt="alt" draggable="false" loading="lazy" class="h-full w-full object-cover" @error="failed = true" />
        <div v-else class="grid h-full w-full place-items-center bg-blush text-leaf/70">
          <span class="text-center"><span class="block text-6xl sm:text-7xl">{{ emoji }}</span></span>
        </div>
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  src: { type: String, default: '' },
  alt: { type: String, default: '' },
  emoji: { type: String, default: '🍜' },
  ratio: { type: String, default: '4 / 5' },
})
const failed = ref(false)
</script>

<style scoped>
.ogee-wrap { filter: drop-shadow(0 26px 30px rgba(110, 11, 18, .28)); width: 100%; }
</style>
