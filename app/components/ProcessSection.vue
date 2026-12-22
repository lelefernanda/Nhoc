<script setup lang="ts">
import { PROCESS_STEPS } from '~/data/agency'
</script>

<template>
  <section class="process-section">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Como funciona</span>
        <h2 class="display-font section-title">Do primeiro papo até o ar, sem burocracia.</h2>
      </div>

      <div class="process-grid">
        <div v-for="item in PROCESS_STEPS" :key="item.step" class="process-card">
          <span class="display-font step-num">{{ item.step }}</span>
          <h3 class="display-font step-title">{{ item.title }}</h3>
          <p class="step-desc">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.process-section {
  padding: 36px 0 64px;
}

.section-head {
  margin-bottom: 32px;
}

.eyebrow {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #60a5fa;
  margin-bottom: 10px;
}

.section-title {
  margin: 0;
  font-size: clamp(1.7rem, 2.9vw, 2.3rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #ffffff;
}

.process-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 20px;
}

@media (min-width: 820px) {
  .process-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.process-card {
  padding: 28px 26px;
  border-radius: var(--radius-md);
  background: rgba(18, 11, 24, 0.62);
  backdrop-filter: blur(18px);
  color: #ffffff;
}

.step-num {
  display: inline-block;
  font-size: 2rem;
  font-weight: 800;
  background: linear-gradient(90deg, #60a5fa, #a855f7, #ec4899);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 12px;
}

.step-title {
  margin: 0 0 8px;
  font-size: 1.16rem;
  font-weight: 700;
}

.step-desc {
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.78);
}
</style>
