<script setup lang="ts">
import { SEGMENTS, type SegmentId } from '~/data/agency'

defineProps<{
  activeSegment: SegmentId
}>()

defineEmits<{
  (e: 'select', id: SegmentId): void
}>()
</script>

<template>
  <section id="segmentos" class="segments-section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">Para todo tipo de negócio</span>
          <h2 class="display-font section-title">
            Doce, salgado ou refeições — feito para o seu cardápio.
          </h2>
        </div>
        <p class="section-note">
          Veja exemplos práticos e alterne a demonstração ao vivo abaixo.
        </p>
      </div>

      <div class="segments-grid">
        <button
          v-for="seg in SEGMENTS"
          :key="seg.id"
          type="button"
          class="segment-card"
          :style="{ '--seg-accent': seg.accent }"
          @click="$emit('select', seg.id)"
        >
          <div class="seg-media">
            <img :src="seg.image" :alt="seg.label" class="seg-img" loading="lazy" />
            <span class="seg-icon-chip">
              <AppIcon :name="seg.id" :size="15" />
            </span>
          </div>

          <div class="seg-body">
            <div class="seg-title-row">
              <span class="display-font seg-name">{{ seg.label }}</span>
              <AppIcon name="arrow-right" :size="15" class="seg-arrow" />
            </div>
            <p class="seg-desc">{{ seg.tagline }}</p>
          </div>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.segments-section {
  padding: 56px 0 40px;
}

.section-head {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 32px;
}

@media (min-width: 820px) {
  .section-head {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }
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

.section-note {
  margin: 0;
  font-size: 0.92rem;
  color: rgba(255, 255, 255, 0.76);
}

.segments-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 16px;
}

@media (min-width: 600px) {
  .segments-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1060px) {
  .segments-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.segment-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 0;
  border: 2px solid transparent;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--surface);
  text-align: left;
  cursor: pointer;
  box-shadow: var(--shadow-soft);
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.22s ease,
    box-shadow 0.24s ease;
}

.segment-card:hover {
  z-index: 2;
  transform: translateY(-8px) scale(1.025);
  border-color: var(--seg-accent);
  box-shadow: 0 30px 62px -18px rgba(0, 0, 0, 0.42),
    0 0 0 4px color-mix(in srgb, var(--seg-accent) 22%, transparent);
}

.seg-media {
  position: relative;
  height: 150px;
  overflow: hidden;
}

.seg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.seg-icon-chip {
  position: absolute;
  top: 12px;
  left: 12px;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--seg-accent);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.seg-body {
  padding: 18px;
}

.seg-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.seg-name {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--ink);
}

.seg-arrow {
  color: var(--seg-accent);
  transition: transform 0.18s ease;
}

.segment-card:hover .seg-arrow {
  transform: translateX(3px);
}

.seg-desc {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.5;
  color: var(--ink-muted);
}
</style>
