<script setup lang="ts">
/**
 * WEEK 1 — Sandbox Entry
 * Navigate between each Day's lesson component.
 * React devs: This <script setup> block runs ONCE at mount (like module scope).
 * Unlike React, it does NOT re-run on every render.
 */
import { ref } from 'vue'

const lessons = [
  { id: 'reactivity', label: 'Day 1-2: SFC + Reactivity' },
  { id: 'refs',       label: 'Day 3-4: ref vs reactive' },
  { id: 'computed',   label: 'Day 5: computed + watch' },
]

const activeLesson = ref('reactivity')
</script>

<template>
  <div class="week">
    <h1>Week 1 — Vue Foundations</h1>

    <!-- Tab bar -->
    <nav class="tabs">
      <button
        v-for="lesson in lessons"
        :key="lesson.id"
        :class="['tab', { active: activeLesson === lesson.id }]"
        @click="activeLesson = lesson.id"
      >
        {{ lesson.label }}
      </button>
    </nav>

    <!-- Conditional rendering — v-if vs v-show -->
    <!-- v-if: truly unmounts/mounts (React default) -->
    <!-- v-show: stays in DOM, toggles display:none -->
    <div class="lesson">
      <SFCLesson     v-if="activeLesson === 'reactivity'" />
      <RefsLesson    v-if="activeLesson === 'refs'" />
      <ComputedLesson v-if="activeLesson === 'computed'" />
    </div>
  </div>
</template>

<script lang="ts">
// Second <script> block — needed ONLY for component-level options
// that <script setup> can't express, like `name`
import SFCLesson from '../components/week1/SFCLesson.vue'
import RefsLesson from '../components/week1/RefsLesson.vue'
import ComputedLesson from '../components/week1/ComputedLesson.vue'
export default { name: 'Week1View' }
</script>

<style scoped>
.week { max-width: 900px; margin: 2rem auto; padding: 0 1.5rem; font-family: system-ui; }
h1 { font-size: 1.75rem; margin-bottom: 1.5rem; }
.tabs { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
.tab { padding: 0.5rem 1rem; border: 2px solid #42b883; background: transparent; cursor: pointer; border-radius: 6px; font-size: 0.875rem; transition: all 0.15s; }
.tab.active { background: #42b883; color: white; }
.lesson { border: 1px solid #ddd; border-radius: 8px; padding: 1.5rem; }
</style>
