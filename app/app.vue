<script setup lang="ts">
import { ref } from 'vue'
import type { SegmentId } from '~/data/agency'

const activeSegment = ref<SegmentId>('burger')
const selectedPlan = ref('Site + Cardápio')

function handleSelectSegment(id: SegmentId) {
  activeSegment.value = id
  const el = document.getElementById('demonstracao')
  el?.scrollIntoView({ behavior: 'smooth' })
}

function handleSelectPlan(planName: string) {
  selectedPlan.value = planName
  const el = document.getElementById('proposta')
  el?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="page-wrapper">
    <NuxtRouteAnnouncer />

    <BackgroundVideo />

    <div class="page-content">
      <AppHeader />

      <main>
        <HeroSection />

        <div class="sections-surface">
          <SolutionsSection />

          <SegmentsSection
            :active-segment="activeSegment"
            @select="handleSelectSegment"
          />

          <DemoPreviewSection
            :active-segment="activeSegment"
            @select="activeSegment = $event"
          />

          <ProcessSection />

          <PricingSection @select-plan="handleSelectPlan" />

          <ContactSection :selected-plan="selectedPlan" />
        </div>
      </main>

      <footer class="site-footer">
        <div class="container footer-grid">
          <div class="footer-brand-col">
            <div class="footer-brand-row">
              <span class="footer-mark" aria-hidden="true">
                <AppIcon name="brand" :size="16" />
              </span>
              <span class="display-font footer-logo">Nhoc!</span>
            </div>
            <p class="footer-copy">
              Soluções digitais sob medida para qualquer estabelecimento do ramo
              alimentício — doce, salgado ou delivery.
            </p>
          </div>

          <div class="footer-col">
            <span class="footer-heading">Navegação</span>
            <div class="footer-links">
              <a href="#solucoes">Soluções</a>
              <a href="#segmentos">Segmentos</a>
              <a href="#demonstracao">Demonstração</a>
              <a href="#planos">Planos</a>
            </div>
          </div>

          <div class="footer-col">
            <span class="footer-heading">Contato</span>
            <div class="footer-meta">
              <a href="mailto:leticia.fernanda.assis.santos@gmail.com" class="footer-email">
                leticia.fernanda.assis.santos@gmail.com
              </a>
              <span>Atendimento Seg. a Sáb.</span>
              <span>Projetos entregues em todo o Brasil</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.page-wrapper {
  position: relative;
  min-height: 100vh;
}

.page-content {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}

.sections-surface {
  background: linear-gradient(
    180deg,
    rgba(15, 8, 22, 0.08) 0%,
    rgba(15, 8, 22, 0.24) 220px,
    rgba(15, 8, 22, 0.34) 100%
  );
  backdrop-filter: blur(2px);
}

.site-footer {
  background: rgba(12, 8, 18, 0.88);
  backdrop-filter: blur(20px);
  color: #ffffff;
  padding: 48px 0;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 28px;
}

@media (min-width: 780px) {
  .footer-grid {
    grid-template-columns: 1.5fr 1fr 1fr;
  }
}

.footer-brand-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.footer-mark {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: linear-gradient(135deg, var(--accent-burger), var(--accent-milkshake));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
}

.footer-logo {
  font-size: 1.25rem;
  font-weight: 800;
}

.footer-copy {
  margin: 0;
  max-width: 340px;
  font-size: 0.9rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.72);
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-heading {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: rgba(255, 255, 255, 0.52);
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.footer-links a {
  text-decoration: none;
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.9rem;
}

.footer-links a:hover {
  color: #ffffff;
}

.footer-meta {
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.8);
}

.footer-email {
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
}

.footer-email:hover {
  color: #ffffff;
  text-decoration: underline;
}
</style>
