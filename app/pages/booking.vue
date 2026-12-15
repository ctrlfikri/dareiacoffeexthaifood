<template>
  <main class="min-h-screen">
    <section class="clip pattern pt-[calc(var(--header-h)+2.5rem)] pb-10 text-center text-leaf sm:pb-14" style="--po:.06">
      <div class="wrap">
        <p class="font-thai text-[clamp(3rem,13vw,7.5rem)] font-black leading-none text-chili">จองโต๊ะ</p>
        <h1 class="h-display -mt-1 !text-ink">Book <em>with us</em></h1>
        <p class="lead mx-auto mt-4 text-center">Events, dine-ins, catering &amp; delivery. We've got you covered.</p>
        <div class="lai mx-auto mt-8 w-44 text-leaf/60" />
      </div>
    </section>

    <div class="wrap pb-20 sm:pb-28">
      <!-- type selector -->
      <div class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <button v-for="t in bookingTypes" :key="t.key" type="button"
          class="group relative flex flex-col items-start gap-1 rounded-[26px] border-[1.5px] p-4 text-left transition sm:p-5"
          :class="activeType === t.key ? 'border-chili bg-chili text-white shadow-[0_18px_36px_-18px_var(--chili)]' : 'border-ink/12 bg-white hover:-translate-y-1 hover:border-chili/50'"
          :aria-pressed="activeType === t.key" @click="setType(t.key)">
          <span class="text-3xl transition group-hover:scale-110">{{ t.icon }}</span>
          <span class="mt-2 font-display text-lg font-semibold leading-tight sm:text-xl">{{ t.label }}</span>
          <span class="font-thai text-xs" :class="activeType === t.key ? 'text-white/80' : 'text-leaf'">{{ t.th }}</span>
          <span class="text-xs" :class="activeType === t.key ? 'text-white/70' : 'text-ink/50'">{{ t.sub }}</span>
        </button>
      </div>

      <div class="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
        <!-- form -->
        <section class="rounded-[32px] border border-ink/10 bg-white p-5 sm:rounded-[40px] sm:p-9 lg:col-span-8">
          <h2 class="font-display text-3xl font-semibold leading-none sm:text-4xl">{{ currentType.icon }} {{ currentType.label }}</h2>
          <p class="mt-3 max-w-xl text-ink/60">{{ currentType.desc }}</p>
          <div class="lai my-6 text-leaf/40" />

          <p v-if="activeType === 'delivery'" class="mb-5 rounded-2xl bg-blush p-4 text-sm text-chili-dark">🛵 In-house delivery available within Penang Island. Contact us to confirm coverage area &amp; delivery time.</p>

          <form class="grid gap-5 sm:grid-cols-2" @submit.prevent="submitForm">
            <div v-for="f in fields" :key="activeType + f.key" :class="f.full ? 'sm:col-span-2' : ''">
              <label class="form-label" :for="'f-' + f.key">{{ f.label }}<span v-if="f.required"> *</span></label>
              <select v-if="f.kind === 'select'" :id="'f-' + f.key" v-model="form[f.key]" class="thai-select" :required="f.required">
                <option value="">{{ f.placeholder }}</option>
                <option v-for="o in f.options" :key="o">{{ o }}</option>
              </select>
              <textarea v-else-if="f.kind === 'textarea'" :id="'f-' + f.key" v-model="form[f.key]" class="thai-input resize-none" :rows="f.rows || 4" :placeholder="f.placeholder" :required="f.required" />
              <input v-else :id="'f-' + f.key" v-model="form[f.key]" :type="f.type || 'text'" class="thai-input" :placeholder="f.placeholder" :min="f.min" :required="f.required" />
            </div>
            <div class="sm:col-span-2">
              <button type="submit" class="btn-primary w-full !py-4">
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" /></svg>
                Send booking request via WhatsApp
              </button>
            </div>
          </form>
        </section>

        <!-- side: live preview + contact -->
        <aside class="flex flex-col gap-6 lg:col-span-4">
          <div class="pattern rounded-[32px] bg-leaf-dark p-5 text-leaf-light sm:p-6" style="--po:.1">
            <p class="eyebrow !text-leaf-light">Live preview</p>
            <div class="mt-4 rounded-2xl rounded-tl-sm bg-paper p-4 text-sm leading-relaxed text-ink shadow-lg">
              <p class="whitespace-pre-line break-words">{{ preview }}</p>
              <p class="mt-2 text-right text-[10px] text-ink/40">this is what we'll receive ✓✓</p>
            </div>
          </div>
          <div class="rounded-[32px] border border-ink/10 bg-blush p-5 sm:p-6">
            <p class="font-thai text-lg font-bold text-chili">ติดต่อเรา</p>
            <p class="font-display text-2xl font-semibold">Prefer to chat?</p>
            <a href="https://wa.me/60198808724" target="_blank" rel="noopener" class="mt-3 inline-flex items-center gap-2 font-semibold text-chili transition hover:text-leaf">+6019-8808724 →</a>
            <ul class="mt-5 space-y-2 border-t border-dashed border-ink/20 pt-4 text-sm text-ink/70">
              <li>📍 Farlim, Air Itam, Penang</li>
              <li>🕐 Daily 11AM – 10PM</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  </main>
</template>

<script setup>
const WHATSAPP_NUMBER = '60198808724'
const today = new Date().toISOString().slice(0, 10)

const bookingTypes = [
  { key: 'event', icon: '🎉', label: 'Major Events', th: 'งานเลี้ยง', sub: 'Birthday, meetings…', desc: 'Planning a birthday party, corporate event, or special celebration? Let us make it unforgettable.' },
  { key: 'dinein', icon: '🍽️', label: 'Dine In', th: 'ทานที่ร้าน', sub: 'Table reservation', desc: 'Reserve your table for a casual meal. Walk-ins welcome, but bookings get priority seating.' },
  { key: 'catering', icon: '🍱', label: 'Catering', th: 'จัดเลี้ยง', sub: 'Events & functions', desc: 'We bring the Thai experience to your venue. Minimum 10 pax. Contact us for a custom quote.' },
  { key: 'delivery', icon: '🛵', label: 'Delivery', th: 'จัดส่ง', sub: 'In-house delivery', desc: 'Order from the comfort of your home. In-house delivery within Penang Island.' },
]

const who = [
  { key: 'name', label: 'Your name', placeholder: 'Full name', required: true },
  { key: 'phone', label: 'Phone / WhatsApp', type: 'tel', placeholder: '+60 1X-XXXXXXX', required: true },
]
const fieldSets = {
  event: [
    ...who,
    { key: 'eventType', label: 'Event type', kind: 'select', placeholder: 'Select event type', required: true, options: ['Birthday Party', 'Engagement / Wedding Anniversary', 'Corporate Meeting', 'Team Gathering', 'Baby Shower', 'Farewell Party', 'Other'] },
    { key: 'guests', label: 'Number of guests', type: 'number', min: 1, placeholder: 'e.g. 20', required: true },
    { key: 'date', label: 'Event date', type: 'date', min: today, required: true },
    { key: 'time', label: 'Preferred time', type: 'time', required: true },
    { key: 'notes', label: 'Special requests / theme', kind: 'textarea', full: true, placeholder: 'Cake, decorations, menu preferences, dietary needs…' },
  ],
  dinein: [
    ...who,
    { key: 'guests', label: 'Number of pax', kind: 'select', placeholder: 'Select pax', required: true, options: ['1–2 pax', '3–5 pax', '6–10 pax', '11–20 pax', '20+ pax'] },
    { key: 'date', label: 'Date', type: 'date', min: today, required: true },
    { key: 'time', label: 'Preferred time', type: 'time', required: true, full: true },
    { key: 'notes', label: 'Pre-order any dishes? (optional)', kind: 'textarea', full: true, rows: 3, placeholder: 'e.g. Siakap 3 Rasa x1, Tom Yam Creamy Seafood x2…' },
  ],
  catering: [
    ...who,
    { key: 'eventType', label: 'Event / occasion', full: true, placeholder: 'e.g. Corporate lunch, family gathering, wedding…', required: true },
    { key: 'guests', label: 'Number of pax', type: 'number', min: 10, placeholder: 'e.g. 50 (min. 10)', required: true },
    { key: 'date', label: 'Date required', type: 'date', min: today, required: true },
    { key: 'address', label: 'Delivery / venue address', full: true, placeholder: 'Full address for catering delivery', required: true },
    { key: 'notes', label: 'Menu preferences', kind: 'textarea', full: true, placeholder: 'Any specific dishes, dietary requirements, budget per head…' },
  ],
  delivery: [
    ...who,
    { key: 'address', label: 'Delivery address', kind: 'textarea', full: true, rows: 3, placeholder: 'Full address including unit no., building, area…', required: true },
    { key: 'time', label: 'Requested delivery time', type: 'time', full: true },
    { key: 'notes', label: 'Your order', kind: 'textarea', full: true, rows: 5, placeholder: 'List your items, e.g.:\n- Nasi Goreng Kampung Thai x2\n- Tom Yam Creamy Seafood x1\n- Thai Milk Tea (Cold) x2', required: true },
  ],
}

const activeType = ref('event')
const currentType = computed(() => bookingTypes.find((t) => t.key === activeType.value))
const fields = computed(() => fieldSets[activeType.value])
const blank = () => ({ name: '', phone: '', eventType: '', guests: '', date: '', time: '', address: '', notes: '' })
const form = ref(blank())
function setType(k) { activeType.value = k; form.value = blank() }

function buildMessage(placeholder = false) {
  const f = form.value, t = currentType.value, v = (x, p) => x || (placeholder ? p : '')
  let m = `🌶️ *Booking Request — Dareia Coffee x Thai Food*\n📋 *Type:* ${t.label}\n\n`
  m += `👤 *Name:* ${v(f.name, '…')}\n📞 *Phone:* ${v(f.phone, '…')}\n`
  if (f.eventType) m += `🎊 *Event:* ${f.eventType}\n`
  if (f.guests) m += `👥 *Guests:* ${f.guests}\n`
  if (f.date) m += `📅 *Date:* ${f.date}\n`
  if (f.time) m += `🕐 *Time:* ${f.time}\n`
  if (f.address) m += `📍 *Address:* ${f.address}\n`
  if (f.notes) m += `\n📝 *Notes:*\n${f.notes}\n`
  return m + `\n_Sent from dareiacoffeexthaifood.com_`
}
const preview = computed(() => buildMessage(true).replace(/\*/g, '').replace(/_/g, ''))
function submitForm() { window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`, '_blank') }

useHead({ title: 'Book — Dareia Coffee x Thai Food' })
</script>
