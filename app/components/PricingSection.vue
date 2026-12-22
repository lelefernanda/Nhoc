<script setup lang="ts">
import { PLANS } from '~/data/agency'

defineEmits<{
  (e: 'select-plan', planName: string): void
}>()
</script>

<template>
  <section id="planos" class="pricing-section">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Planos & Investimento</span>
        <h2 class="display-font section-title">
          Soluções claras para cada fase do seu negócio.
        </h2>
      </div>

      <div class="pricing-grid">
        <article
          v-for="plan in PLANS"
          :key="plan.id"
          class="plan-card"
          :class="{ featured: plan.featured }"
          :style="{ '--plan-accent': plan.accent }"
        >
          <div class="plan-top">
            <span v-if="plan.featured" class="popular-tag">Mais escolhido</span>
            <h3 class="display-font plan-name">{{ plan.name }}</h3>
            <p class="plan-desc">{{ plan.description }}</p>
          </div>

          <div class="plan-price-block">
            <span class="display-font plan-price">{{ plan.price }}</span>
            <span class="plan-billing">{{ plan.billing }}</span>
          </div>

          <ul class="plan-features">
            <li v-for="feat in plan.features" :key="feat">
              <AppIcon name="check" :size="15" class="feat-check" />
              <span>{{ feat }}</span>
            </li>
          </ul>

          <button
            type="button"
            class="plan-cta"
            @click="$emit('select-plan', plan.id)"
          >
            Solicitar {{ plan.name }}
          </button>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pricing-section {
  padding: 40px 0 68px;
}

.section-head {
  max-width: 600px;
  margin-bottom: 34px;
}

.eyebrow {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #ff85b3;
  margin-bottom: 10px;
}

.section-title {
  margin: 0;
  font-size: clamp(1.7rem, 2.9vw, 2.3rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #ffffff;
}

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 24px 20px;
  padding-top: 14px;
}

@media (min-width: 900px) {
  .pricing-grid {
    grid-template-columns: repeat(3, 1fr);
    align-items: stretch;
  }
}

.plan-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 32px 26px 28px;
  border-radius: var(--radius-md);
  border: 2px solid transparent;
  background: var(--surface);
  backdrop-filter: blur(18px);
  box-shadow: var(--shadow-soft);
  color: var(--ink);
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.22s ease,
    box-shadow 0.24s ease;
}

.plan-card:hover {
  z-index: 2;
  transform: translateY(-8px) scale(1.025);
  border-color: var(--plan-accent);
  box-shadow: 0 30px 62px -18px rgba(0, 0, 0, 0.42),
    0 0 0 4px color-mix(in srgb, var(--plan-accent) 22%, transparent);
}

.plan-card.featured {
  background: #ffffff;
  box-shadow: 0 26px 56px -16px rgba(37, 99, 235, 0.35);
}

.plan-card.featured:hover {
  box-shadow: 0 34px 66px -18px rgba(37, 99, 235, 0.48),
    0 0 0 4px rgba(37, 99, 235, 0.22);
}

.popular-tag {
  position: absolute;
  top: -13px;
  left: 26px;
  display: inline-block;
  padding: 5px 13px;
  border-radius: var(--radius-pill);
  background: var(--plan-accent);
  color: #ffffff;
  font-size: 0.73rem;
  font-weight: 700;
  box-shadow: 0 6px 16px -4px rgba(37, 99, 235, 0.5);
}

.plan-top {
  min-height: 102px;
}

.plan-name {
  margin: 0 0 8px;
  font-size: 1.32rem;
  font-weight: 800;
}

.plan-desc {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--ink-muted);
}

.plan-price-block {
  margin: 22px 0;
  padding: 18px 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.plan-price {
  font-size: 2rem;
  font-weight: 800;
  color: var(--ink);
}

.plan-billing {
  font-size: 0.82rem;
  color: var(--ink-muted);
}

.plan-features {
  list-style: none;
  margin: 0 0 26px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 11px;
  flex: 1;
}

.plan-features li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 0.9rem;
  color: var(--ink);
}

.feat-check {
  color: var(--plan-accent);
  flex-shrink: 0;
  margin-top: 2px;
}

.plan-cta {
  width: 100%;
  padding: 13px 20px;
  border: none;
  border-radius: var(--radius-pill);
  background: var(--plan-accent);
  color: #ffffff;
  font-size: 0.92rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.16s ease, filter 0.16s ease;
}

.plan-cta:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
}
</style>
