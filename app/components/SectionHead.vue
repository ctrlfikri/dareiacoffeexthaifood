<template>
  <div class="flex flex-col gap-4" :class="center ? 'items-center text-center' : 'items-start'">
    <p class="eyebrow"><span v-if="th" class="th">{{ th }}</span><i v-if="th" />{{ kicker }}</p>
    <h2 class="h-display" :class="light ? 'text-paper' : ''"><slot /></h2>
    <p v-if="$slots.sub" class="lead" :class="[center ? 'mx-auto' : '', light ? '!text-paper/70' : '']"><slot name="sub" /></p>
  </div>
</template>

<script setup>
defineProps({ kicker: String, th: String, center: Boolean, light: Boolean })
</script>
