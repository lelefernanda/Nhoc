<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { SEGMENTS, type SegmentId } from '~/data/agency'

const props = defineProps<{
  activeSegment: SegmentId
}>()

defineEmits<{
  (e: 'select', id: SegmentId): void
}>()

const viewMode = ref<'desktop' | 'mobile'>('desktop')
const cart = ref<Record<string, number>>({})
const showWhatsappPreview = ref(false)

const current = computed(
  () => SEGMENTS.find((s) => s.id === props.activeSegment) ?? SEGMENTS[0]!
)

watch(
  () => props.activeSegment,
  () => {
    cart.value = {}
    showWhatsappPreview.value = false
  }
)

function parsePrice(priceStr: string): number {
  const cleaned = priceStr.replace(/[^\d,]/g, '').replace(',', '.')
  return Number.parseFloat(cleaned) || 0
}

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function addToDemo(name: string) {
  cart.value[name] = (cart.value[name] ?? 0) + 1
}

function removeFromDemo(name: string) {
  const currentQty = cart.value[name] ?? 0
  if (currentQty <= 1) {
    const next = { ...cart.value }
    delete next[name]
    cart.value = next
  } else {
    cart.value[name] = currentQty - 1
  }
}

const demoItems = computed(() =>
  current.value.products
    .filter((p) => (cart.value[p.name] ?? 0) > 0)
    .map((p) => ({
      ...p,
      qty: cart.value[p.name] ?? 0,
      lineTotal: parsePrice(p.price) * (cart.value[p.name] ?? 0)
    }))
)

const totalCount = computed(() =>
  demoItems.value.reduce((sum, item) => sum + item.qty, 0)
)

const totalPrice = computed(() =>
  demoItems.value.reduce((sum, item) => sum + item.lineTotal, 0)
)

const whatsappMessage = computed(() => {
  const lines = demoItems.value.map(
    (item) => `• ${item.qty}x ${item.name} (${formatBRL(item.lineTotal)})`
  )
  return `Olá! Quero fazer um pedido na ${current.value.sampleBrand}:\n${lines.join('\n')}\nTotal: ${formatBRL(totalPrice.value)}`
})
</script>

<template>
  <section id="demonstracao" class="demo-section">
    <div class="container">
      <div class="demo-top">
        <div class="demo-heading-group">
          <span class="eyebrow">Demonstração interativa</span>
          <h2 class="display-font section-title">
            Teste como o cardápio real funciona para o seu cliente.
          </h2>
        </div>

        <div class="demo-controls">
          <div class="device-toggle" role="group" aria-label="Modo de visualização">
            <button
              type="button"
              class="toggle-btn"
              :class="{ active: viewMode === 'desktop' }"
              @click="viewMode = 'desktop'"
            >
              <AppIcon name="desktop" :size="16" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              class="toggle-btn"
              :class="{ active: viewMode === 'mobile' }"
              @click="viewMode = 'mobile'"
            >
              <AppIcon name="mobile" :size="16" />
              <span>Celular</span>
            </button>
          </div>
        </div>
      </div>

      <div class="segment-tabs">
        <button
          v-for="seg in SEGMENTS"
          :key="seg.id"
          type="button"
          class="seg-tab"
          :class="{ active: activeSegment === seg.id }"
          :style="{ '--tab-accent': seg.accent }"
          @click="$emit('select', seg.id)"
        >
          <AppIcon :name="seg.id" :size="15" />
          <span>{{ seg.label }}</span>
        </button>
      </div>

      <div class="mockup-stage">
        <div
          class="mockup-frame"
          :class="viewMode"
          :style="{ '--demo-accent': current.accent }"
        >
          <!-- Browser / Device Chrome -->
          <div class="mockup-chrome">
            <div class="chrome-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div class="chrome-url">
              {{ current.sampleBrand.toLowerCase().replace(/\s+/g, '') }}.com.br
            </div>
            <span class="chrome-live">Prévia interativa</span>
          </div>

          <!-- Simulated Storefront Header -->
          <div class="mock-store-bar">
            <div class="mock-store-brand">
              <span class="mock-store-dot" />
              <span class="display-font mock-store-name">{{ current.sampleBrand }}</span>
            </div>
            <div class="mock-store-meta">
              <span class="mock-status">Aberto agora</span>
              <span class="mock-eta">30–40 min</span>
            </div>
          </div>

          <!-- Main Storefront Body -->
          <div class="mockup-body">
            <div class="mock-hero">
              <img :src="current.image" :alt="current.sampleBrand" class="mock-hero-img" />
              <div class="mock-hero-overlay">
                <span class="mock-brand-pill">Mais pedido</span>
                <h3 class="display-font mock-headline">{{ current.sampleHeadline }}</h3>
                <span class="mock-order-tag">Escolha seus itens e finalize no WhatsApp</span>
              </div>
            </div>

            <div class="mock-menu">
              <div class="mock-menu-head">
                <span class="mock-menu-title">Cardápio em destaque</span>
                <span class="mock-menu-hint">Clique em + para testar</span>
              </div>

              <div class="mock-items">
                <div
                  v-for="prod in current.products"
                  :key="prod.name"
                  class="mock-item"
                  :class="{ selected: (cart[prod.name] ?? 0) > 0 }"
                >
                  <img :src="current.image" :alt="prod.name" class="mock-item-thumb" />

                  <div class="mock-item-info">
                    <div class="mock-item-name">{{ prod.name }}</div>
                    <div class="mock-item-detail">{{ prod.detail }}</div>
                    <div class="mock-item-price">{{ prod.price }}</div>
                  </div>

                  <div v-if="(cart[prod.name] ?? 0) > 0" class="mock-stepper">
                    <button
                      type="button"
                      class="mock-step-btn"
                      aria-label="Remover item"
                      @click="removeFromDemo(prod.name)"
                    >
                      −
                    </button>
                    <span class="mock-qty">{{ cart[prod.name] }}</span>
                    <button
                      type="button"
                      class="mock-step-btn"
                      aria-label="Adicionar item"
                      @click="addToDemo(prod.name)"
                    >
                      +
                    </button>
                  </div>

                  <button
                    v-else
                    type="button"
                    class="mock-add"
                    :aria-label="`Adicionar ${prod.name}`"
                    @click="addToDemo(prod.name)"
                  >
                    +
                  </button>
                </div>
              </div>

              <!-- Live Cart Bar inside the demo -->
              <div v-if="totalCount > 0" class="mock-cart-bar">
                <div class="mock-cart-summary">
                  <span class="mock-cart-count">{{ totalCount }} {{ totalCount === 1 ? 'item' : 'itens' }}</span>
                  <span class="mock-cart-total">{{ formatBRL(totalPrice) }}</span>
                </div>
                <button
                  type="button"
                  class="mock-send-btn"
                  @click="showWhatsappPreview = true"
                >
                  <AppIcon name="whatsapp" :size="15" />
                  <span>Ver pedido</span>
                </button>
              </div>
              <div v-else class="mock-empty-hint">
                Adicione um item acima para simular o pedido pronto no WhatsApp.
              </div>
            </div>
          </div>

          <!-- Simulated WhatsApp Order Preview Overlay -->
          <div v-if="showWhatsappPreview" class="mock-modal-backdrop" @click.self="showWhatsappPreview = false">
            <div class="mock-modal">
              <div class="mock-modal-head">
                <span class="display-font">Mensagem pronta no WhatsApp</span>
                <button type="button" class="mock-close" @click="showWhatsappPreview = false">×</button>
              </div>
              <pre class="mock-wa-bubble">{{ whatsappMessage }}</pre>
              <p class="mock-modal-note">
                Seu cliente envia assim, já somado e organizado — zero comissão para apps.
              </p>
              <button
                type="button"
                class="mock-modal-cta"
                @click="showWhatsappPreview = false"
              >
                Continuar testando
              </button>
            </div>
          </div>
        </div>
      </div>

      <p class="demo-caption">
        Simulação interativa: clique nos botões <strong>+</strong> para montar um pedido e ver como ele chega pronto para você no WhatsApp.
      </p>
    </div>
  </section>
</template>

<style scoped>
.demo-section {
  padding: 40px 0 76px;
}

.demo-top {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-bottom: 22px;
}

@media (min-width: 860px) {
  .demo-top {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }
}

.demo-heading-group {
  min-width: 0;
  flex: 1;
}

.demo-controls {
  flex-shrink: 0;
}

.eyebrow {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #c4b5fd;
  margin-bottom: 10px;
}

.section-title {
  margin: 0;
  font-size: clamp(1.65rem, 2.8vw, 2.25rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #ffffff;
}

.device-toggle {
  display: inline-flex;
  padding: 4px;
  border-radius: var(--radius-pill);
  background: rgba(18, 11, 24, 0.78);
  backdrop-filter: blur(14px);
}

.toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 16px;
  border-radius: var(--radius-pill);
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.78);
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
}

.toggle-btn.active {
  background: #ffffff;
  color: var(--ink);
}

.segment-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.seg-tab {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 16px;
  border-radius: var(--radius-pill);
  border: none;
  background: rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(10px);
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.18s ease, transform 0.18s ease;
}

.seg-tab:hover {
  background: rgba(255, 255, 255, 0.24);
}

.seg-tab.active {
  background: var(--tab-accent);
  color: #ffffff;
}

.mockup-stage {
  display: flex;
  justify-content: center;
}

.mockup-frame {
  position: relative;
  width: 100%;
  border-radius: 22px;
  overflow: hidden;
  background: #ffffff;
  box-shadow: 0 32px 68px -20px rgba(0, 0, 0, 0.58);
  transition: max-width 0.35s ease;
}

.mockup-frame.desktop {
  max-width: 1060px;
}

.mockup-frame.mobile {
  max-width: 400px;
}

.mockup-chrome {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 18px;
  background: #f1f0f5;
}

.chrome-dots {
  display: flex;
  gap: 6px;
}

.chrome-dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #d0ceda;
}

.chrome-url {
  flex: 1;
  max-width: 340px;
  padding: 4px 12px;
  border-radius: 8px;
  background: #ffffff;
  color: #646373;
  font-size: 0.78rem;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chrome-live {
  margin-left: auto;
  display: none;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--demo-accent);
}

@media (min-width: 640px) {
  .mockup-frame.desktop .chrome-live {
    display: inline;
  }
}

.mock-store-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 20px;
  background: #ffffff;
  border-bottom: 1px solid #eceaf2;
}

.mock-store-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.mock-store-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--demo-accent);
}

.mock-store-name {
  font-size: 0.96rem;
  font-weight: 800;
  color: var(--ink);
}

.mock-store-meta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.75rem;
}

.mock-status {
  padding: 3px 9px;
  border-radius: var(--radius-pill);
  background: rgba(16, 185, 129, 0.12);
  color: #059669;
  font-weight: 700;
}

.mock-eta {
  color: var(--ink-muted);
  font-weight: 500;
}

.mockup-body {
  display: grid;
  grid-template-columns: 1fr;
}

.mockup-frame.desktop .mockup-body {
  grid-template-columns: 0.95fr 1.15fr;
}

.mock-hero {
  position: relative;
  min-height: 210px;
  overflow: hidden;
}

.mockup-frame.desktop .mock-hero {
  min-height: 410px;
}

.mock-hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.mock-hero-overlay {
  position: absolute;
  inset: 0;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 8px;
  color: #ffffff;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.76) 100%);
}

.mock-brand-pill {
  align-self: flex-start;
  padding: 4px 11px;
  border-radius: var(--radius-pill);
  background: var(--demo-accent);
  font-size: 0.74rem;
  font-weight: 700;
}

.mock-headline {
  margin: 0;
  font-size: 1.4rem;
  font-weight: 800;
  line-height: 1.15;
}

.mock-order-tag {
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.88);
}

.mock-menu {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  background: #ffffff;
}

.mock-menu-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.mock-menu-title {
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--ink);
}

.mock-menu-hint {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--demo-accent);
}

.mock-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mock-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 14px;
  background: #f7f6fa;
  border: 1.5px solid transparent;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

.mock-item.selected {
  border-color: var(--demo-accent);
  background: #ffffff;
}

.mock-item-thumb {
  width: 54px;
  height: 54px;
  border-radius: 10px;
  object-fit: cover;
  flex-shrink: 0;
}

.mock-item-info {
  flex: 1;
  min-width: 0;
}

.mock-item-name {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--ink);
}

.mock-item-detail {
  font-size: 0.76rem;
  color: var(--ink-muted);
  margin-top: 2px;
}

.mock-item-price {
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--ink);
  margin-top: 3px;
}

.mock-add {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: var(--demo-accent);
  color: #ffffff;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.15s ease;
}

.mock-add:hover {
  transform: scale(1.08);
}

.mock-stepper {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 6px;
  border-radius: var(--radius-pill);
  background: #f1eff6;
  flex-shrink: 0;
}

.mock-step-btn {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: #ffffff;
  color: var(--ink);
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.mock-qty {
  min-width: 14px;
  text-align: center;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--ink);
}

.mock-cart-bar {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 14px;
  background: var(--ink);
  color: #ffffff;
}

.mock-cart-summary {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.mock-cart-count {
  font-size: 0.74rem;
  color: rgba(255, 255, 255, 0.7);
}

.mock-cart-total {
  font-size: 0.98rem;
  font-weight: 700;
}

.mock-send-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 14px;
  border-radius: var(--radius-pill);
  border: none;
  background: var(--demo-accent);
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
}

.mock-empty-hint {
  margin-top: auto;
  padding: 11px 14px;
  border-radius: 12px;
  background: #f5f4f9;
  font-size: 0.79rem;
  color: var(--ink-muted);
  text-align: center;
}

.mock-modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(14, 9, 20, 0.65);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 5;
}

.mock-modal {
  width: 100%;
  max-width: 380px;
  padding: 20px;
  border-radius: 18px;
  background: #ffffff;
  color: var(--ink);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.3);
}

.mock-modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  font-weight: 700;
  font-size: 0.96rem;
}

.mock-close {
  border: none;
  background: #f1eff6;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.1rem;
  color: var(--ink);
}

.mock-wa-bubble {
  margin: 0 0 12px;
  padding: 14px;
  border-radius: 12px;
  background: #ecfdf5;
  color: #065f46;
  font-family: inherit;
  font-size: 0.84rem;
  line-height: 1.5;
  white-space: pre-wrap;
}

.mock-modal-note {
  margin: 0 0 14px;
  font-size: 0.8rem;
  color: var(--ink-muted);
  line-height: 1.45;
}

.mock-modal-cta {
  width: 100%;
  padding: 10px 16px;
  border-radius: var(--radius-pill);
  border: none;
  background: var(--demo-accent);
  color: #ffffff;
  font-size: 0.86rem;
  font-weight: 700;
  cursor: pointer;
}

.demo-caption {
  margin: 18px auto 0;
  max-width: 580px;
  text-align: center;
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.78);
}
</style>
