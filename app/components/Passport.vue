<template>
  <div class="clip rounded-[36px] border-2 border-leaf/40 bg-white p-6 sm:rounded-[44px] sm:p-10 lg:p-12">
    <CurryLeaf class="absolute -top-5 right-2 h-28 w-28 rotate-45 text-leaf/10" />
    <div class="relative grid items-center gap-10 md:grid-cols-2 md:gap-14">
      <div>
        <p class="eyebrow"><span class="th">สมุดสะสม</span><i />Dareia Passport</p>
        <h2 class="h-display mt-4">Collect <em>{{ GOAL }} leaves.</em><br>Get a free {{ REWARD }}.</h2>
        <p class="lead mt-5">Every visit, find today's secret word on our counter card and type it below. One leaf per day, valid for {{ DAYS }} days.</p>
        <form v-if="!done" class="mt-6 flex max-w-md flex-col gap-2 min-[420px]:flex-row" @submit.prevent="stamp">
          <input v-model="word" class="thai-input uppercase tracking-widest" placeholder="Today's secret word" autocomplete="off" />
          <button class="btn-primary">Stamp</button>
        </form>
        <p class="mt-3 min-h-6 text-sm font-semibold" :class="ok ? 'text-leaf' : 'text-chili'">{{ msg }}</p>
      </div>
      <div>
        <div class="rounded-[28px] bg-paper p-4 ring-1 ring-ink/10 sm:p-5">
          <div class="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[.2em] text-ink/50">
            <span>No. 0001</span><span class="font-thai text-xs normal-case tracking-normal text-leaf">หนังสือเดินทางอร่อย</span>
          </div>
          <div class="grid grid-cols-3 gap-2.5 sm:gap-3">
            <div v-for="n in GOAL" :key="n" class="grid aspect-square place-items-center rounded-full border-2 border-dashed transition-all duration-500"
              :class="n <= count ? 'border-leaf bg-leaf/10' : 'border-ink/15'">
              <CurryLeaf class="h-1/2 w-1/2 transition-all duration-700" :class="n <= count ? 'rotate-0 scale-100 text-leaf' : 'scale-75 -rotate-45 text-ink/10'" />
            </div>
          </div>
        </div>
        <div v-if="done" class="mt-4 rounded-3xl bg-chili p-5 text-center text-white">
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
