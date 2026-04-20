<script setup lang="ts">
/**
 * LESSON: computed() and watch/watchEffect
 *
 * computed() ≈ useMemo() — but NO dependency array ever
 * watch()    ≈ useEffect() with specific deps — but has old/new values
 * watchEffect() ≈ useEffect() without deps — auto-tracks
 */
import { ref, computed, watch, watchEffect, nextTick } from 'vue'

// ─── computed() ───────────────────────────────────────────────────────────────
const firstName = ref('Hieu')
const lastName = ref('Nguyen')

// React: const fullName = useMemo(() => `${firstName} ${lastName}`, [firstName, lastName])
// Vue:   no dependency array — Vue auto-tracks!
const fullName = computed(() => `${firstName.value} ${lastName.value}`)

// Writable computed — NO REACT EQUIVALENT
// Deconstructs the full name back into parts when set
const writableFullName = computed({
  get: () => `${firstName.value} ${lastName.value}`,
  set: (val: string) => {
    const parts = val.split(' ')
    firstName.value = parts[0] ?? ''
    lastName.value = parts.slice(1).join(' ')
  }
})

const charCount = computed(() => writableFullName.value.length)

// ─── watch() ──────────────────────────────────────────────────────────────────
const watchLog = ref<string[]>([])

// Lazy by default (doesn't run on mount)
// React: useEffect(() => { /* runs on mount + when count changes */ }, [count])
// Vue:   watch runs ONLY when count changes, not on mount
const count = ref(0)

watch(count, (newVal, oldVal) => {
  watchLog.value.push(`count: ${oldVal} → ${newVal}`)
})

// Immediate: run on mount too
const message = ref('')
watch(message, (newVal) => {
  watchLog.value.push(`message changed: "${newVal}"`)
}, { immediate: false }) // ← change to true to run on mount

// Watch multiple sources
watch([firstName, lastName], ([newFirst, newLast], [oldFirst, oldLast]) => {
  watchLog.value.push(`name: "${oldFirst} ${oldLast}" → "${newFirst} ${newLast}"`)
})

// ─── watchEffect() ────────────────────────────────────────────────────────────
// Auto-tracks any reactive dependency accessed synchronously in the callback
// Runs IMMEDIATELY on mount, then re-runs when deps change
const effectLog = ref<string[]>([])

watchEffect(() => {
  // This line makes watchEffect track `count` and `fullName`
  effectLog.value.push(`[effect] count=${count.value}, name="${fullName.value}"`)
  // Limit log size
  if (effectLog.value.length > 5) effectLog.value.shift()
})

// watchEffect with cleanup (like useEffect's return cleanup)
watchEffect((onCleanup) => {
  const timer = setInterval(() => {
    // Don't actually log rapidly — just demonstrating the pattern
  }, 1000)
  onCleanup(() => clearInterval(timer))
})

// ─── flush: 'post' — run AFTER DOM update ──────────────────────────────────
// Default flush is 'pre' (before render). Use 'post' when you need DOM access.
const domRef = ref<HTMLElement | null>(null)

watch(count, async () => {
  // With flush: 'post', DOM is already updated when this runs
  await nextTick() // explicit alternative to flush: 'post'
  console.log('DOM updated. Element:', domRef.value?.textContent)
}, { flush: 'post' })

// ─── Stopping a watcher ────────────────────────────────────────────────────
const logEnabled = ref(true)
const stop = watch(count, () => {
  if (!logEnabled.value) return
})
// Uncomment to stop: stop()

const clearLogs = () => { watchLog.value = []; effectLog.value = [] }
</script>

<template>
  <div class="lesson-section">
    <h2>computed() + watch + watchEffect</h2>

    <!-- computed() -->
    <div class="concept">
      <h3>computed() — No Dependency Arrays!</h3>
      <p class="note">
        <strong>React:</strong> <code>useMemo(() => fn, [dep1, dep2])</code> — manual deps<br>
        <strong>Vue:</strong> <code>computed(() => fn)</code> — auto-tracks, zero config
      </p>
      <div class="inputs">
        <label>First: <input v-model="firstName" /></label>
        <label>Last: <input v-model="lastName" /></label>
      </div>
      <p>Full name: <strong>{{ fullName }}</strong> ({{ charCount }} chars)</p>
    </div>

    <!-- Writable computed -->
    <div class="concept special">
      <h3>Writable computed() — No React Equivalent</h3>
      <p class="note">Has a custom setter that writes BACK to the source refs.</p>
      <label>
        Edit full name:
        <input v-model="writableFullName" placeholder="Type full name" />
      </label>
      <p>firstName: <strong>{{ firstName }}</strong>, lastName: <strong>{{ lastName }}</strong></p>
    </div>

    <!-- watch() -->
    <div class="concept">
      <h3>watch() — Access old + new values</h3>
      <p class="note">
        <strong>React:</strong> <code>useEffect(() => {"{ }"}, [dep])</code> — NO old value<br>
        <strong>Vue:</strong> <code>watch(dep, (newVal, oldVal) => {"{ }"})</code> — both values!
      </p>
      <div class="row">
        <button @click="count--">−</button>
        <strong>{{ count }}</strong>
        <button @click="count++">+</button>
      </div>
      <label>Message: <input v-model="message" placeholder="Type to trigger watch" /></label>
      <div class="log" ref="domRef">
        <div v-for="(entry, i) in watchLog" :key="i" class="log-entry">{{ entry }}</div>
        <div v-if="watchLog.length === 0" class="empty">Interact above to see watch logs</div>
      </div>
    </div>

    <!-- watchEffect() -->
    <div class="concept">
      <h3>watchEffect() — Auto-tracks, Runs Immediately</h3>
      <p class="note">
        Runs on mount + whenever any accessed reactive dep changes.<br>
        No dependency array ever — Vue figures it out.
      </p>
      <div class="log">
        <div v-for="(entry, i) in effectLog" :key="i" class="log-entry effect">{{ entry }}</div>
      </div>
    </div>

    <button class="clear" @click="clearLogs">Clear logs</button>

    <!-- Key differences table -->
    <div class="concept gotcha">
      <h3>⚠️ watch vs watchEffect Summary</h3>
      <table>
        <tr><th></th><th>watch</th><th>watchEffect</th></tr>
        <tr><td>Runs on mount?</td><td>No (unless immediate: true)</td><td>Yes, always</td></tr>
        <tr><td>Old value?</td><td>Yes ✅</td><td>No</td></tr>
        <tr><td>Dep tracking</td><td>Explicit source</td><td>Automatic</td></tr>
        <tr><td>React analogy</td><td>useEffect with deps</td><td>useEffect (auto-deps)</td></tr>
      </table>
    </div>
  </div>
</template>

<style scoped>
.lesson-section { display: flex; flex-direction: column; gap: 1.5rem; }
h2 { font-size: 1.4rem; margin: 0 0 0.5rem; color: #42b883; }
h3 { font-size: 1rem; margin: 0 0 0.75rem; }
.concept { padding: 1rem; background: #f8f9fa; border-radius: 8px; border-left: 4px solid #42b883; }
.concept.gotcha { border-left-color: #ff9800; }
.concept.special { border-left-color: #2196f3; }
.note { font-size: 0.875rem; color: #555; background: #fff; padding: 0.5rem; border-radius: 4px; margin: 0.5rem 0; }
.inputs { display: flex; gap: 1rem; flex-wrap: wrap; margin: 0.5rem 0; }
label { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.875rem; }
input { padding: 0.4rem 0.6rem; border: 1px solid #ddd; border-radius: 4px; font-size: 0.9rem; }
.row { display: flex; align-items: center; gap: 1rem; margin: 0.5rem 0; }
button { padding: 0.4rem 1rem; border: 1px solid #42b883; border-radius: 4px; background: white; cursor: pointer; }
button:hover { background: #42b883; color: white; }
button.clear { align-self: flex-start; margin-top: -0.5rem; border-color: #ccc; }
.log { background: #1e1e1e; border-radius: 6px; padding: 0.75rem; min-height: 60px; max-height: 160px; overflow-y: auto; margin-top: 0.5rem; }
.log-entry { font-size: 0.8rem; color: #98c379; font-family: monospace; padding: 0.1rem 0; }
.log-entry.effect { color: #61afef; }
.empty { font-size: 0.8rem; color: #555; font-family: monospace; }
table { width: 100%; border-collapse: collapse; font-size: 0.8rem; }
th, td { padding: 0.4rem 0.6rem; border: 1px solid #ddd; text-align: left; }
th { background: #f0f0f0; }
</style>
