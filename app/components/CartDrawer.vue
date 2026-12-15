<template>
  <Teleport to="body">
    <Transition name="backdrop">
      <div v-if="isCartOpen" class="fixed inset-0 z-[60] bg-wok/60 backdrop-blur-sm" @click="closeCart" />
    </Transition>

    <Transition name="drawer">
      <aside v-if="isCartOpen" class="fixed bottom-0 right-0 top-0 z-[70] flex w-full max-w-md flex-col bg-paper shadow-2xl" role="dialog" aria-label="Your order">
        <div class="lai text-leaf/50" aria-hidden="true" />
        <div class="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
          <div>
            <p class="font-thai text-sm text-leaf">รายการสั่งซื้อ</p>
            <h2 class="font-display text-3xl font-semibold leading-none">Your Order</h2>
            <p class="mt-1 text-xs text-ink/50">{{ itemCount }} item{{ itemCount !== 1 ? 's' : '' }}</p>
          </div>
          <button class="grid h-11 w-11 place-items-center rounded-full border border-ink/15 transition hover:bg-ink hover:text-paper" aria-label="Close" @click="closeCart">
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div class="flex-1 overflow-y-auto px-5 pb-4 sm:px-7">
          <div v-if="cartItems.length === 0" class="grid h-full place-items-center text-center">
            <div>
              <div class="mx-auto grid h-28 w-28 place-items-center rounded-full bg-blush text-5xl">🍜</div>
              <p class="mt-5 font-display text-2xl">Nothing here yet</p>
              <p class="mt-1 text-sm text-ink/50">Add something delicious, we'll keep the wok hot.</p>
              <NuxtLink to="/menu" class="btn-outline mt-6" @click="closeCart">Browse menu</NuxtLink>
            </div>
          </div>

          <ul v-else class="space-y-3">
            <li v-for="item in cartItems" :key="item.id" class="flex items-center gap-3 rounded-2xl border border-ink/10 bg-white p-3">
              <div class="min-w-0 flex-1">
                <p class="text-sm font-semibold leading-tight">{{ item.name }}</p>
                <p class="mt-1 font-display text-chili">RM{{ (item.price * item.qty).toFixed(2) }}</p>
              </div>
              <div class="flex shrink-0 items-center gap-1 rounded-full bg-blush p-1">
                <button class="grid h-8 w-8 place-items-center rounded-full bg-white text-lg leading-none text-chili transition hover:bg-chili hover:text-white" aria-label="Less" @click="updateQty(item.id, item.qty - 1)">−</button>
                <span class="w-6 text-center text-sm font-bold">{{ item.qty }}</span>
                <button class="grid h-8 w-8 place-items-center rounded-full bg-white text-lg leading-none text-chili transition hover:bg-chili hover:text-white" aria-label="More" @click="updateQty(item.id, item.qty + 1)">+</button>
              </div>
              <button class="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink/30 transition hover:bg-chili/10 hover:text-chili" aria-label="Remove" @click="removeItem(item.id)">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </li>
          </ul>
        </div>

        <div v-if="cartItems.length > 0" class="space-y-4 border-t border-dashed border-ink/20 bg-white px-5 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-7">
          <textarea v-model="note" class="thai-input h-20 resize-none !text-sm" placeholder="Special requests? Allergies? (optional)" />
          <div class="flex items-baseline justify-between">
            <span class="text-xs font-bold uppercase tracking-[.2em] text-ink/60">Total</span>
            <span class="font-display text-3xl font-semibold text-chili">RM{{ cartTotal.toFixed(2) }}</span>
          </div>
          <button class="btn-primary w-full !py-4" @click="checkoutViaWhatsApp(note)">
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" /></svg>
            Order via WhatsApp
          </button>
          <button class="w-full text-xs text-ink/40 transition hover:text-chili" @click="clearCart">Clear all items</button>
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>

<script setup>
const { cartItems, isCartOpen, itemCount, cartTotal, removeItem, updateQty, clearCart, closeCart, checkoutViaWhatsApp } = useCart()
const note = ref('')
watch(isCartOpen, (v) => { if (import.meta.client) document.body.style.overflow = v ? 'hidden' : '' })
onMounted(() => { const k = (e) => e.key === 'Escape' && closeCart(); window.addEventListener('keydown', k); onBeforeUnmount(() => window.removeEventListener('keydown', k)) })
</script>

<style scoped>
.backdrop-enter-active, .backdrop-leave-active { transition: opacity .3s ease; }
.backdrop-enter-from, .backdrop-leave-to { opacity: 0; }
.drawer-enter-active, .drawer-leave-active { transition: transform .35s cubic-bezier(.4, 0, .2, 1); }
.drawer-enter-from, .drawer-leave-to { transform: translateX(100%); }
</style>
