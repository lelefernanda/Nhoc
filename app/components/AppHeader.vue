<template>
  <header class="site-header">
    <div class="container header-inner">
      <a href="#top" class="brand">
        <span class="brand-mark" aria-hidden="true">
          <AppIcon name="brand" :size="18" />
        </span>
        <span class="display-font brand-name">Nhoc!</span>
        <span class="brand-sub">Digital para Gastronomia</span>
      </a>

      <nav class="nav-links" aria-label="Navegação principal">
        <a href="#solucoes" class="nav-link link-blue">Soluções</a>
        <a href="#segmentos" class="nav-link link-purple">Segmentos</a>
        <a href="#demonstracao" class="nav-link link-sky">Demonstração</a>
        <a href="#planos" class="nav-link link-pink">Planos</a>
      </nav>

      <a
        href="https://wa.me/5519982659293?text=Ol%C3%A1!%20Quero%20solicitar%20uma%20proposta%20para%20o%20meu%20neg%C3%B3cio."
        target="_blank"
        rel="noopener noreferrer"
        class="cta-btn"
      >
        <span>Solicitar Proposta</span>
        <AppIcon name="arrow-right" :size="16" />
      </a>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 40;
  padding: 16px 0;
  background-color: rgba(14, 9, 20, 0.88);
  backdrop-filter: blur(18px);
}

.site-header::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: linear-gradient(90deg, #2563eb 0%, #7c2ae8 50%, #ec4899 100%);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: #ffffff;
}

.brand-mark {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, #2563eb, #7c2ae8, #ec4899);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 18px -4px rgba(124, 42, 232, 0.55);
}

.brand-name {
  font-size: 1.32rem;
  font-weight: 800;
  letter-spacing: -0.03em;
}

.brand-sub {
  display: none;
  font-size: 0.78rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.68);
  margin-left: 6px;
}

@media (min-width: 1120px) {
  .brand-sub {
    display: inline;
  }
}

.nav-links {
  display: none;
  align-items: center;
  gap: 32px;
}

@media (min-width: 820px) {
  .nav-links {
    display: flex;
  }
}

.nav-link {
  position: relative;
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
  padding: 4px 0;
  transition: color 0.18s ease;
}

.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 2px;
  border-radius: 2px;
  background: var(--link-accent, #60a5fa);
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.2s ease;
}

.nav-link:hover {
  color: #ffffff;
}

.nav-link:hover::after {
  transform: scaleX(1);
}

.link-blue {
  --link-accent: #3b82f6;
}

.link-purple {
  --link-accent: #a855f7;
}

.link-sky {
  --link-accent: #60a5fa;
}

.link-pink {
  --link-accent: #ec4899;
}

.cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: var(--radius-pill);
  background: linear-gradient(135deg, #2563eb 0%, #7c2ae8 52%, #ec4899 100%);
  color: #ffffff;
  font-size: 0.88rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 8px 22px -6px rgba(124, 42, 232, 0.55);
  transition: transform 0.18s ease, box-shadow 0.2s ease, filter 0.18s ease;
}

.cta-btn:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
  box-shadow: 0 12px 26px -6px rgba(236, 72, 153, 0.65);
}
</style>
