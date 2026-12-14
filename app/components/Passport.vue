<template>
  <div class="relative overflow-hidden rounded-[40px] border-2 border-leaf/40 bg-white p-6 sm:p-10">
    <div class="grid items-center gap-8 md:grid-cols-2">
      <div>
        <p class="text-xs uppercase tracking-[.3em] text-leaf">Dareia Passport</p>
        <h2 class="mt-2 font-display text-4xl sm:text-5xl font-semibold leading-none">Collect <em class="text-chili">{{ GOAL }} leaves.</em><br>Get a free {{ REWARD }}.</h2>
        <p class="mt-4 max-w-md text-ink/65">Every visit, find today's secret word on our counter card and type it below. One leaf per day, valid for {{ DAYS }} days.</p>
        <form v-if="!done" class="mt-5 flex max-w-sm gap-2" @submit.prevent="stamp">
          <input v-model="word" class="thai-input uppercase tracking-widest" placeholder="Today's secret word" autocomplete="off" />
          <button class="btn-primary !px-5">Stamp</button>
        </form>
        <p class="mt-3 min-h-6 text-sm" :class="ok ? 'text-leaf' : 'text-chili'">{{ msg }}</p>
      </div>
      <div>
        <div class="grid grid-cols-3 gap-3">
          <div v-for="n in GOAL" :key="n" class="grid aspect-square place-items-center rounded-3xl border-2 border-dashed transition-all duration-500"
            :class="n <= count ? 'border-leaf bg-leaf/10 scale-100' : 'border-ink/15'">
            <CurryLeaf class="h-1/2 w-1/2 transition-all duration-700" :class="n <= count ? 'text-leaf rotate-0 scale-100' : 'text-ink/10 -rotate-45 scale-75'" />
          </div>
        </div>
        <div v-if="done" class="mt-5 rounded-3xl bg-chili p-5 text-center text-white">
          <p class="font-display text-2xl">🎉 Free {{ REWARD }} unlocked</p>
          <p class="mt-1 text-sm text-white/80">Show this to our team at the counter</p>
          <button class="mt-3 rounded-full bg-white px-5 py-2 text-sm font-bold text-chili" @click="redeem">Staff: mark redeemed</button>
        </div>
        <p v-else class="mt-4 text-center text-sm text-ink/50">{{ GOAL - count }} more to go</p>
      </div>
    </div>
  </div>
</template>

<script setup>
// ── Owner config ──────────────────────────────────────────────
const GOAL = 6, DAYS = 30, REWARD = 'Thai Milk Tea'
// One word per day; print it on a counter card. Cycles by day-of-year.
const WORDS = ['LEMONGRASS', 'GALANGAL', 'BASIL', 'KAFFIR', 'TAMARIND', 'CORIANDER', 'PANDAN', 'CHILLI', 'COCONUT', 'TURMERIC', 'JASMINE', 'SAMBAL', 'LIMAU', 'GINGER']
const KEY = 'dareia-passport'
const { now, isoDay } = useMyClock()
const stamps = ref([]), word = ref(''), msg = ref(''), ok = ref(false)
const count = computed(() => Math.min(stamps.value.length, GOAL))
const done = computed(() => stamps.value.length >= GOAL)
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(stamps.value)) } catch {} }
onMounted(() => {
  try { stamps.value = JSON.parse(localStorage.getItem(KEY) || '[]') } catch { stamps.value = [] }
  const cutoff = Date.now() - DAYS * 864e5
  stamps.value = stamps.value.filter((d) => new Date(d).getTime() > cutoff)
})
function stamp() {
  const d = now.value || new Date()
  const doy = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5)
  if (word.value.trim().toUpperCase() !== WORDS[doy % WORDS.length]) { ok.value = false; msg.value = 'Hmm, that word is not today\'s. Check the counter card.'; return }
  if (stamps.value.includes(isoDay.value)) { ok.value = false; msg.value = 'Already stamped today. See you tomorrow!'; return }
  stamps.value.push(isoDay.value); save(); word.value = ''; ok.value = true; msg.value = 'Leaf collected! 🌿'
}
function redeem() { stamps.value = []; save(); ok.value = true; msg.value = 'Redeemed. Start a new passport!' }
</script>
