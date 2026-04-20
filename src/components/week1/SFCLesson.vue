<script setup lang="ts">
/**
 * LESSON: SFC Structure + Basic Reactivity
 *
 * REACT EQUIVALENT:
 * function Counter() {
 *   const [count, setCount] = useState(0)
 *   return <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>
 * }
 *
 * KEY DIFFERENCE: This setup() block runs exactly ONCE.
 * React's component function runs on every render.
 */
import { ref, onMounted, onUnmounted } from 'vue'

// ref() — reactive primitive
// In <script>: count.value    ← needs .value
// In <template>: {{ count }}  ← auto-unwrapped, no .value!
const count = ref(0)

const increment = () => count.value++
const decrement = () => count.value--
const reset = () => count.value = 0

// Lifecycle — onMounted ≈ useEffect(() => {}, [])
// onUnmounted ≈ the cleanup return from useEffect
const startTime = ref('')

onMounted(() => {
  startTime.value = new Date().toLocaleTimeString()
  console.log('✅ Component mounted — ref to DOM elements are accessible here')
})

onUnmounted(() => {
  console.log('✅ Component unmounted — run your cleanup here (listeners, timers, etc.)')
})
</script>

<template>
  <div class="lesson-section">
    <h2>SFC Structure &amp; ref()</h2>

    <div class="concept">
      <h3>ref() Basics</h3>
      <p class="note">
        <strong>React:</strong> <code>const [count, setCount] = useState(0)</code><br>
        <strong>Vue:</strong> <code>const count = ref(0)</code>
      </p>

      <div class="counter">
        <button @click="decrement">−</button>
        <span class="count">{{ count }}</span>
        <!-- ↑ No .value in template — Vue auto-unwraps top-level refs -->
        <button @click="increment">+</button>
      </div>
      <button class="reset" @click="reset">Reset</button>
    </div>

    <div class="concept">
      <h3>Lifecycle</h3>
      <p class="note">
        <code>onMounted</code> ≈ <code>useEffect(() => {}, [])</code><br>
        <code>onUnmounted</code> ≈ cleanup return from useEffect
      </p>
      <p>Mounted at: <strong>{{ startTime }}</strong></p>
      <p class="tip">Open DevTools Console to see lifecycle logs.</p>
    </div>

    <div class="concept gotcha">
      <h3>⚠️ Gotcha: .value in Script vs Template</h3>
      <pre><code>// Script — needs .value
count.value++

// Template — NO .value (auto-unwrapped)
{{ count }}</code></pre>
      <p>This trips up every React dev for the first ~3 days. Muscle memory will kick in.</p>
    </div>
  </div>
</template>

<style scoped>
.lesson-section { display: flex; flex-direction: column; gap: 1.5rem; }
h2 { font-size: 1.4rem; margin: 0 0 0.5rem; color: #42b883; }
h3 { font-size: 1rem; margin: 0 0 0.75rem; }
.concept { padding: 1rem; background: #f8f9fa; border-radius: 8px; border-left: 4px solid #42b883; }
.concept.gotcha { border-left-color: #ff9800; }
.note { font-size: 0.875rem; color: #555; background: #fff; padding: 0.5rem; border-radius: 4px; margin: 0.5rem 0; }
.tip { font-size: 0.8rem; color: #888; margin: 0; }
.counter { display: flex; align-items: center; gap: 1rem; margin: 1rem 0; }
.counter button { width: 36px; height: 36px; border-radius: 50%; border: 2px solid #42b883; background: transparent; cursor: pointer; font-size: 1.25rem; transition: all 0.15s; }
.counter button:hover { background: #42b883; color: white; }
.count { font-size: 2rem; font-weight: bold; min-width: 3rem; text-align: center; }
.reset { padding: 0.4rem 1rem; border: 1px solid #ccc; border-radius: 4px; cursor: pointer; background: white; }
pre { background: #1e1e1e; color: #d4d4d4; padding: 1rem; border-radius: 6px; font-size: 0.8rem; overflow-x: auto; margin: 0.5rem 0; }
</style>
