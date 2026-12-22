<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { PLANS } from '~/data/agency'

const WHATSAPP_NUMBER = '5519982659293'

const props = defineProps<{
  selectedPlan: string
}>()

const name = ref('')
const business = ref('')
const niche = ref('Restaurante / Lanchonete')
const phone = ref('')
const plan = ref(props.selectedPlan || PLANS[1]!.id)
const submitted = ref(false)

watch(
  () => props.selectedPlan,
  (val) => {
    if (val) plan.value = val
  }
)

const whatsappUrl = computed(() => {
  const message = [
    'Olá! Quero solicitar uma proposta:',
    `• Nome: ${name.value}`,
    `• Negócio: ${business.value}`,
    `• Segmento: ${niche.value}`,
    `• WhatsApp: ${phone.value}`,
    `• Solução desejada: ${plan.value}`
  ].join('\n')
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
})

function handleSubmit() {
  window.open(whatsappUrl.value, '_blank', 'noopener,noreferrer')
  submitted.value = true
}

function resetForm() {
  name.value = ''
  business.value = ''
  phone.value = ''
  submitted.value = false
}
</script>

<template>
  <section id="proposta" class="contact-section">
    <div class="container">
      <div class="contact-panel">
        <div class="contact-copy">
          <span class="eyebrow">Vamos tirar do papel</span>
          <h2 class="display-font contact-title">
            Peça uma proposta para o seu negócio de comida.
          </h2>
          <p class="contact-subtitle">
            Preencha os dados ao lado e retornamos com uma sugestão de layout e
            prazo ideal para o seu estabelecimento alimentício.
          </p>

          <div class="contact-points">
            <div class="point-row">
              <AppIcon name="whatsapp" :size="18" />
              <span>Atendimento direto e sem enrolação</span>
            </div>
            <div class="point-row">
              <AppIcon name="check" :size="18" />
              <span>Orçamento personalizado em até 24h</span>
            </div>
          </div>
        </div>

        <div class="form-card">
          <div v-if="submitted" class="success-box">
            <span class="success-icon">
              <AppIcon name="check" :size="26" />
            </span>
            <h3 class="display-font">Redirecionando para o WhatsApp!</h3>
            <p>
              Obrigado, <strong>{{ name || 'parceiro' }}</strong>. Preparamos os
              dados de <strong>{{ business || 'seu negócio' }}</strong> para o
              plano <strong>{{ plan }}</strong>. Se a conversa não abriu
              automaticamente, clique abaixo.
            </p>
            <a
              :href="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="submit-btn"
              style="text-decoration: none;"
            >
              <AppIcon name="whatsapp" :size="17" />
              <span>Abrir WhatsApp</span>
            </a>
            <button type="button" class="secondary-link-btn" @click="resetForm">
              Enviar nova solicitação
            </button>
          </div>

          <form v-else class="proposal-form" @submit.prevent="handleSubmit">
            <div class="field">
              <label for="lead-name">Seu nome</label>
              <input
                id="lead-name"
                v-model="name"
                type="text"
                required
                placeholder="Ex.: Mariana Silva"
              />
            </div>

            <div class="field">
              <label for="lead-business">Nome do seu negócio</label>
              <input
                id="lead-business"
                v-model="business"
                type="text"
                required
                placeholder="Ex.: Casa do Sabor"
              />
            </div>

            <div class="field-row">
              <div class="field">
                <label for="lead-niche">Segmento</label>
                <select id="lead-niche" v-model="niche">
                  <option value="Restaurante / Lanchonete">Restaurante / Lanchonete</option>
                  <option value="Doces / Confeitaria / Sobremesas">Doces / Confeitaria / Sobremesas</option>
                  <option value="Salgados / Cafeteria / Padaria">Salgados / Cafeteria / Padaria</option>
                  <option value="Marmitaria / Delivery">Marmitaria / Delivery</option>
                  <option value="Outro ramo alimentício">Outro ramo alimentício</option>
                </select>
              </div>

              <div class="field">
                <label for="lead-phone">WhatsApp</label>
                <input
                  id="lead-phone"
                  v-model="phone"
                  type="tel"
                  required
                  placeholder="(11) 99999-9999"
                />
              </div>
            </div>

            <div class="field">
              <label for="lead-plan">Solução desejada</label>
              <select id="lead-plan" v-model="plan">
                <option v-for="p in PLANS" :key="p.id" :value="p.id">
                  {{ p.name }}
                </option>
              </select>
            </div>

            <button type="submit" class="submit-btn">
              <span>Solicitar Proposta</span>
              <AppIcon name="arrow-right" :size="17" />
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  padding: 24px 0 96px;
}

.contact-panel {
  display: grid;
  grid-template-columns: 1fr;
  gap: 36px;
  padding: clamp(28px, 5vw, 56px);
  border-radius: var(--radius-lg);
  background: rgba(18, 11, 24, 0.72);
  backdrop-filter: blur(22px);
  color: #ffffff;
}

@media (min-width: 920px) {
  .contact-panel {
    grid-template-columns: 1fr 1.05fr;
    align-items: center;
  }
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

.contact-title {
  margin: 0 0 14px;
  font-size: clamp(1.75rem, 3vw, 2.4rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.025em;
}

.contact-subtitle {
  margin: 0 0 26px;
  font-size: 0.98rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.8);
}

.contact-points {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.point-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.92rem;
  color: rgba(255, 255, 255, 0.9);
}

.form-card {
  padding: 28px;
  border-radius: var(--radius-md);
  background: #ffffff;
  color: var(--ink);
}

.proposal-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.field-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

@media (min-width: 560px) {
  .field-row {
    grid-template-columns: 1fr 1fr;
  }
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field label {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--ink);
}

.field input,
.field select {
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid rgba(20, 20, 26, 0.14);
  background: #f8f7fb;
  color: var(--ink);
  font-size: 0.92rem;
  font-family: inherit;
  outline: none;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

.field input:focus,
.field select:focus {
  border-color: var(--accent-acai);
  background: #ffffff;
}

.submit-btn {
  margin-top: 6px;
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 22px;
  border: none;
  border-radius: var(--radius-pill);
  background: linear-gradient(135deg, var(--accent-burger), var(--accent-milkshake));
  color: #ffffff;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.16s ease, filter 0.16s ease;
}

.submit-btn:hover {
  transform: translateY(-1px);
  filter: brightness(1.05);
}

.success-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
  padding: 20px 10px;
}

.success-icon {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: rgba(16, 185, 129, 0.14);
  color: #059669;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.success-box h3 {
  margin: 0;
  font-size: 1.3rem;
}

.success-box p {
  margin: 0 0 8px;
  font-size: 0.92rem;
  line-height: 1.55;
  color: var(--ink-muted);
}

.secondary-link-btn {
  border: none;
  background: transparent;
  color: var(--ink-muted);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  padding: 4px 8px;
}

.secondary-link-btn:hover {
  color: var(--ink);
}
</style>
