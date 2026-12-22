<template>
  <section id="top" class="hero">
    <div class="hero-scrim" aria-hidden="true" />

    <div class="container hero-shell">
      <div class="hero-content">
        <span class="hero-eyebrow">Websites & Cardápios Digitais</span>

        <h1 class="display-font hero-title">
          Seu negócio de comida,<br />
          <span class="highlight-text">vendendo mais</span> no digital.
        </h1>

        <p class="hero-subtitle">
          Criamos sites modernos, landing pages e cardápios digitais sob medida
          para qualquer estabelecimento do ramo alimentício — doce, salgado,
          artesanal ou delivery.
        </p>

        <div class="hero-actions">
          <a href="#proposta" class="btn-primary">
            <span>Quero meu projeto</span>
            <AppIcon name="arrow-right" :size="17" />
          </a>
          <a href="#demonstracao" class="btn-secondary">Ver demonstração</a>
        </div>
      </div>

      <div class="hero-metrics" aria-label="Benefícios principais">
        <div class="metric-item">
          <span class="display-font metric-value">0%</span>
          <span class="metric-label">comissão por pedido</span>
        </div>
        <div class="metric-item">
          <span class="display-font metric-value">7 dias</span>
          <span class="metric-label">prazo médio de entrega</span>
        </div>
        <div class="metric-item">
          <span class="display-font metric-value">100%</span>
          <span class="metric-label">otimizado para celular</span>
        </div>
        <div class="metric-item">
          <span class="display-font metric-value">Direto</span>
          <span class="metric-label">pedidos no seu WhatsApp</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  padding: 120px 0 36px;
  color: #ffffff;
}

.hero-scrim {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
      95deg,
      rgba(15, 8, 22, 0.56) 0%,
      rgba(15, 8, 22, 0.24) 36%,
      transparent 64%
    ),
    linear-gradient(
      180deg,
      transparent 0%,
      transparent 78%,
      rgba(15, 8, 22, 0.34) 100%
    );
}

.hero-shell {
  position: relative;
  z-index: 2;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 40px;
}

.hero-content {
  margin-top: auto;
  margin-bottom: auto;
  max-width: 500px;
}

.hero-eyebrow {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #60a5fa;
  margin-bottom: 16px;
}

.hero-title {
  margin: 0 0 18px;
  font-size: clamp(2.25rem, 4.1vw, 3.55rem);
  font-weight: 800;
  line-height: 1.07;
  letter-spacing: -0.03em;
  text-shadow: 0 4px 24px rgba(0, 0, 0, 0.25);
}

.highlight-text {
  background: linear-gradient(90deg, #60a5fa 0%, #a855f7 50%, #ec4899 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-subtitle {
  margin: 0 0 30px;
  font-size: 1.02rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.88);
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.35);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 26px;
  border-radius: var(--radius-pill);
  background: linear-gradient(135deg, var(--accent-burger), var(--accent-milkshake));
  color: #ffffff;
  font-weight: 700;
  font-size: 0.95rem;
  text-decoration: none;
  box-shadow: 0 12px 28px -8px rgba(124, 42, 232, 0.55);
  transition: transform 0.18s ease, box-shadow 0.2s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 32px -8px rgba(236, 72, 153, 0.65);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 24px;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(10px);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  transition: background-color 0.2s ease, transform 0.18s ease;
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.24);
  transform: translateY(-2px);
}

.hero-metrics {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.18);
}

@media (min-width: 780px) {
  .hero-metrics {
    grid-template-columns: repeat(4, 1fr);
  }
}

.metric-item {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.metric-value {
  font-size: 1.4rem;
  font-weight: 800;
  color: #ffffff;
}

.metric-label {
  font-size: 0.84rem;
  color: rgba(255, 255, 255, 0.78);
}
</style>
