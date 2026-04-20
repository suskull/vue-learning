<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'

const weeks = [
  { num: 1, label: 'Foundations' },
  { num: 2, label: 'Templates & Components' },
  { num: 3, label: 'Lifecycle & Forms' },
  { num: 4, label: 'Advanced Topics' },
  { num: 5, label: 'Ecosystem' },
  { num: 6, label: 'Testing & SSR' },
]
</script>

<template>
  <div id="app">
    <header class="app-header">
      <div class="header-inner">
        <div class="brand">
          <span class="logo">⚡</span>
          <span class="title">Vue Learning Sandbox</span>
          <span class="subtitle">React → Vue · 6 Weeks</span>
        </div>
        <nav class="week-nav">
          <RouterLink
            v-for="week in weeks"
            :key="week.num"
            :to="`/week/${week.num}`"
            class="nav-link"
            :active-class="'active'"
          >
            W{{ week.num }}
            <span class="nav-tooltip">{{ week.label }}</span>
          </RouterLink>
        </nav>
      </div>
    </header>

    <main class="app-main">
      <RouterView />
    </main>
  </div>
</template>

<style>
/* Global resets */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: #fafafa; color: #213547; }
code { font-family: 'JetBrains Mono', 'Fira Code', monospace; font-size: 0.875em; background: #eee; padding: 0.1em 0.3em; border-radius: 3px; }
</style>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: #1a1a2e;
  border-bottom: 1px solid #2d2d4e;
  box-shadow: 0 2px 12px rgba(0,0,0,0.2);
}

.header-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0.75rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.logo { font-size: 1.4rem; }

.title {
  font-size: 1rem;
  font-weight: 700;
  color: #42b883;
  white-space: nowrap;
}

.subtitle {
  font-size: 0.7rem;
  color: #666;
  background: #252540;
  padding: 0.15rem 0.5rem;
  border-radius: 99px;
}

.week-nav {
  display: flex;
  gap: 0.25rem;
}

.nav-link {
  position: relative;
  padding: 0.35rem 0.7rem;
  color: #888;
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: 6px;
  transition: all 0.15s;
}

.nav-link:hover { color: #42b883; background: rgba(66,184,131,0.1); }
.nav-link.active { color: #42b883; background: rgba(66,184,131,0.15); }

.nav-tooltip {
  display: none;
  position: absolute;
  top: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  background: #2d2d4e;
  color: #ccc;
  font-size: 0.75rem;
  white-space: nowrap;
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
  pointer-events: none;
}

.nav-link:hover .nav-tooltip { display: block; }

.app-main {
  min-height: calc(100vh - 56px);
}
</style>
