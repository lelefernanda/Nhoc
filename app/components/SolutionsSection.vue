<script setup lang="ts">
import { SOLUTIONS } from '~/data/agency'
</script>

<template>
  <section id="solucoes" class="solutions-section">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">O que fazemos</span>
        <h2 class="display-font section-title">
          Tudo o que seu negócio de comida precisa para vender online.
        </h2>
        <p class="section-subtitle">
          Nada de sites genéricos ou cardápios confusos. Desenhamos cada detalhe
          para destacar seus produtos e facilitar o pedido.
        </p>
      </div>

      <div class="solutions-grid">
        <article
          v-for="sol in SOLUTIONS"
          :key="sol.id"
          class="solution-card"
          :style="{ '--sol-accent': sol.accent }"
        >
          <span class="sol-icon">
            <AppIcon :name="sol.icon" :size="22" />
          </span>

          <h3 class="display-font sol-title">{{ sol.title }}</h3>
          <p class="sol-desc">{{ sol.description }}</p>

          <ul class="sol-list">
            <li v-for="item in sol.highlights" :key="item">
              <AppIcon name="check" :size="15" class="check-icon" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.solutions-section {
  padding: 88px 0 56px;
}

.section-head {
  max-width: 640px;
  margin-bottom: 40px;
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
  margin: 0 0 12px;
  font-size: clamp(1.8rem, 3.2vw, 2.55rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.025em;
  color: #ffffff;
}

.section-subtitle {
  margin: 0;
  font-size: 1rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.78);
}

.solutions-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 20px;
}

@media (min-width: 860px) {
  .solutions-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.solution-card {
  position: relative;
  padding: 30px 26px;
  border-radius: var(--radius-md);
  border: 2px solid transparent;
  background: var(--surface);
  backdrop-filter: blur(18px);
  box-shadow: var(--shadow-soft);
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.22s ease,
    box-shadow 0.24s ease;
}

.solution-card:hover {
  z-index: 2;
  transform: translateY(-8px) scale(1.025);
  border-color: var(--sol-accent);
  box-shadow: 0 30px 62px -18px rgba(0, 0, 0, 0.42),
    0 0 0 4px color-mix(in srgb, var(--sol-accent) 22%, transparent);
}

.sol-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: var(--sol-accent);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}

.sol-title {
  margin: 0;
  font-size: 1.24rem;
  font-weight: 700;
  color: var(--ink);
  letter-spacing: -0.015em;
}

.sol-desc {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.6;
  color: var(--ink-muted);
}

.sol-list {
  list-style: none;
  margin: 6px 0 0;
  padding: 16px 0 0;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sol-list li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 0.88rem;
  color: var(--ink);
  font-weight: 500;
}

.check-icon {
  color: var(--sol-accent);
  flex-shrink: 0;
  margin-top: 2px;
}
</style>
