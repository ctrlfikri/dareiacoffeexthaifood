// Ticking "Malaysia time" clock (client-only) used for open status, lunch countdown & daily rotation.
const now = ref(null)
let timer = null
export const useMyClock = () => {
  const tick = () => { now.value = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kuala_Lumpur' })) }
  onMounted(() => { tick(); if (!timer) timer = setInterval(tick, 1000) })
  const pad = (n) => String(n).padStart(2, '0')
  const hms = (secs) => `${pad(Math.floor(secs / 3600))}:${pad(Math.floor((secs % 3600) / 60))}:${pad(secs % 60)}`
  const secOfDay = computed(() => (now.value ? now.value.getHours() * 3600 + now.value.getMinutes() * 60 + now.value.getSeconds() : 0))
  const isoDay = computed(() => (now.value ? `${now.value.getFullYear()}-${pad(now.value.getMonth() + 1)}-${pad(now.value.getDate())}` : ''))
  return { now, secOfDay, isoDay, hms }
}
