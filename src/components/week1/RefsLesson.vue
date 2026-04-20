<script setup lang="ts">
/**
 * LESSON: ref() vs reactive() — The Most Critical Vue Concept
 *
 * USE ref() FOR:   primitives, arrays, swappable objects
 * USE reactive() FOR: complex objects where you always access via property
 *
 * Golden rule: When in doubt, use ref() for everything.
 */
import { ref, reactive, toRefs, shallowRef, markRaw, toRaw, customRef } from 'vue'

// ─── ref() ────────────────────────────────────────────────────────────────────
const name = ref('Vue Learner')
const count = ref(0)
const items = ref<string[]>(['a', 'b', 'c'])

// ✅ Mutating arrays with ref — no spread needed! Vue detects push/pop/splice
const addItem = () => items.value.push(`item-${items.value.length + 1}`)
const removeItem = () => items.value.pop()

// ─── reactive() ───────────────────────────────────────────────────────────────
const user = reactive({
  firstName: 'Hieu',
  lastName: 'Nguyen',
  age: 30,
})

// Direct mutation — no setter needed (unlike React's setState)
const birthday = () => user.age++

// ─── GOTCHA: Destructuring reactive() breaks reactivity ────────────────────
// ❌ const { age } = user  — age is now a plain number, NOT reactive
// ✅ Fix: toRefs()
const { firstName, lastName } = toRefs(user)
// Now firstName and lastName are Refs — firstName.value works!

// ─── Escape Hatches ────────────────────────────────────────────────────────
// shallowRef: only .value reassignment triggers updates (nested changes don't)
const bigData = shallowRef({ nested: { value: 42 } })

// markRaw: prevent an object from ever being made reactive (third-party class, etc.)
class MyChart { draw() { console.log('drawing') } }
const chart = markRaw(new MyChart()) // safe to store in reactive state

// toRaw: extract plain object from reactive proxy (for JSON.stringify, etc.)
const rawUser = () => toRaw(user)

// ─── customRef: debounced input (no React equivalent) ─────────────────────
function useDebouncedRef(initialValue: string, delay = 300) {
  let timeout: ReturnType<typeof setTimeout>
  return customRef((track, trigger) => ({
    get() { track(); return initialValue },
    set(value: string) {
      clearTimeout(timeout)
      timeout = setTimeout(() => { initialValue = value; trigger() }, delay)
    }
  }))
}

const searchQuery = useDebouncedRef('')
const debouncedValue = ref('')
// Watch the debounced ref to show its effect
import { watch } from 'vue'
watch(searchQuery, (val) => { debouncedValue.value = val })
</script>

<template>
  <div class="lesson-section">
    <h2>ref() vs reactive()</h2>

    <!-- ref() Demo -->
    <div class="concept">
      <h3>ref() — Your Primary Tool</h3>
      <p class="note">
        <strong>React:</strong> <code>const [name, setName] = useState('x')</code><br>
        <strong>Vue:</strong> <code>const name = ref('x')</code> → mutate with <code>name.value = 'y'</code>
      </p>

      <label>Name:
        <input v-model="name" placeholder="Type anything" />
      </label>
      <p>Hello, <strong>{{ name }}</strong>!</p>
    </div>

    <!-- Array mutation with ref() -->
    <div class="concept">
      <h3>Arrays with ref() — Mutation Works ✅</h3>
      <p class="note">
        <strong>React:</strong> <code>setItems(prev => [...prev, newItem])</code> — must spread<br>
        <strong>Vue:</strong> <code>items.value.push(newItem)</code> — direct mutation is fine!
      </p>
      <div class="row">
        <button @click="addItem">+ Add</button>
        <button @click="removeItem">− Remove</button>
      </div>
      <ul>
        <li v-for="item in items" :key="item">{{ item }}</li>
      </ul>
    </div>

    <!-- reactive() -->
    <div class="concept">
      <h3>reactive() — Object-Level Reactivity</h3>
      <p class="note">
        Direct property mutation (no setter function): <code>user.age++</code>
      </p>
      <p>{{ user.firstName }} {{ user.lastName }}, age {{ user.age }}</p>
      <button @click="birthday">🎂 Birthday (+1)</button>
    </div>

    <!-- Destructuring gotcha -->
    <div class="concept gotcha">
      <h3>⚠️ Gotcha: Destructuring reactive() — Use toRefs()</h3>
      <pre><code>// ❌ BREAKS REACTIVITY — firstName is now a plain string
const { firstName } = user

// ✅ CORRECT — toRefs() converts each property to a Ref
const { firstName } = toRefs(user)</code></pre>
      <p>toRefs firstName: <strong>{{ firstName }}</strong></p>
      <input v-model="firstName" placeholder="Edit via toRefs" />
    </div>

    <!-- Escape hatches -->
    <div class="concept escape">
      <h3>🚪 Escape Hatches</h3>
      <ul>
        <li><code>shallowRef()</code> — only tracks <code>.value</code> reassignment, not deep changes</li>
        <li><code>markRaw(obj)</code> — tells Vue "never make this reactive" (class instances, etc.)</li>
        <li><code>toRaw(proxy)</code> — extract the original plain object from a reactive proxy</li>
      </ul>
      <button @click="() => console.log(rawUser())">Log raw user (DevTools)</button>
    </div>

    <!-- customRef debounce demo -->
    <div class="concept">
      <h3>customRef() — Debounced Input (No React Equivalent)</h3>
      <p class="note">Creates a ref with custom get/set logic. Here: debounced by 300ms.</p>
      <input v-model="searchQuery" placeholder="Type quickly — updates debounced" />
      <p>Debounced value: <strong>"{{ debouncedValue }}"</strong></p>
    </div>
  </div>
</template>

<style scoped>
.lesson-section { display: flex; flex-direction: column; gap: 1.5rem; }
h2 { font-size: 1.4rem; margin: 0 0 0.5rem; color: #42b883; }
h3 { font-size: 1rem; margin: 0 0 0.75rem; }
.concept { padding: 1rem; background: #f8f9fa; border-radius: 8px; border-left: 4px solid #42b883; }
.concept.gotcha { border-left-color: #ff9800; }
.concept.escape { border-left-color: #9c27b0; }
.note { font-size: 0.875rem; color: #555; background: #fff; padding: 0.5rem; border-radius: 4px; margin: 0.5rem 0; }
label { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.875rem; margin-bottom: 0.5rem; }
input { padding: 0.4rem 0.6rem; border: 1px solid #ddd; border-radius: 4px; font-size: 0.9rem; width: 100%; max-width: 300px; }
.row { display: flex; gap: 0.5rem; margin-bottom: 0.75rem; }
button { padding: 0.4rem 1rem; border: 1px solid #42b883; border-radius: 4px; background: white; cursor: pointer; }
button:hover { background: #42b883; color: white; }
ul { margin: 0.5rem 0; padding-left: 1.5rem; }
pre { background: #1e1e1e; color: #d4d4d4; padding: 1rem; border-radius: 6px; font-size: 0.8rem; overflow-x: auto; margin: 0.5rem 0; }
</style>
