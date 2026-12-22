<script setup lang="ts">
export type IconName =
  | 'brand'
  | 'burger'
  | 'acai'
  | 'sorvete'
  | 'milkshake'
  | 'layout'
  | 'menu'
  | 'sparkles'
  | 'desktop'
  | 'mobile'
  | 'check'
  | 'arrow-right'
  | 'whatsapp'

withDefaults(
  defineProps<{
    name: IconName
    size?: number
  }>(),
  {
    size: 20
  }
)
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <!-- Brand Mark -->
    <template v-if="name === 'brand'">
      <path d="M5 12a7 7 0 0 1 14 0" />
      <path d="M4 15h16" />
      <path d="M7 18h10" />
    </template>

    <!-- Layout / Website -->
    <template v-else-if="name === 'layout'">
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18" />
      <path d="M9 9v11" />
    </template>

    <!-- Digital Menu -->
    <template v-else-if="name === 'menu'">
      <rect x="5" y="3" width="14" height="18" rx="2.5" />
      <path d="M9 8h6" />
      <path d="M9 12h6" />
      <path d="M9 16h3.5" />
    </template>

    <!-- Sparkles / Branding -->
    <template v-else-if="name === 'sparkles'">
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
      <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
    </template>

    <!-- Desktop -->
    <template v-else-if="name === 'desktop'">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8" />
      <path d="M12 16v4" />
    </template>

    <!-- Mobile -->
    <template v-else-if="name === 'mobile'">
      <rect x="7" y="2.5" width="10" height="19" rx="2.2" />
      <path d="M11 18h2" />
    </template>

    <!-- Burger -->
    <template v-else-if="name === 'burger'">
      <path d="M4 11c0-3.8 3.6-6.5 8-6.5s8 2.7 8 6.5H4Z" />
      <path d="M3.5 14h17" />
      <path d="M5 17.2c0 1.3 1.1 2.3 2.5 2.3h9c1.4 0 2.5-1 2.5-2.3V16H5v1.2Z" />
    </template>

    <!-- Açaí Bowl -->
    <template v-else-if="name === 'acai'">
      <path d="M4 12h16a8 8 0 0 1-16 0Z" />
      <path d="M7.5 12c.3-2 2-3.5 4.5-3.5s4.2 1.5 4.5 3.5" />
      <circle cx="9.5" cy="6.5" r="1.2" />
      <circle cx="14" cy="5.8" r="1" />
    </template>

    <!-- Sorvete -->
    <template v-else-if="name === 'sorvete'">
      <path d="M7.5 11.5h9L12 21l-4.5-9.5Z" />
      <path d="M7.5 11.5a4.5 4.5 0 0 1 9 0" />
      <path d="M9.8 7.5a2.4 2.4 0 0 1 4.4 0" />
    </template>

    <!-- Milkshake -->
    <template v-else-if="name === 'milkshake'">
      <path d="M7 10h10l-1.3 10.5a1 1 0 0 1-1 .9H9.3a1 1 0 0 1-1-.9L7 10Z" />
      <path d="M6.5 10a5.5 5.5 0 0 1 11 0" />
      <path d="M13 4.8 15.5 2h2" />
    </template>

    <!-- Check -->
    <template v-else-if="name === 'check'">
      <path d="m5 12.5 4.2 4.2L19 7" />
    </template>

    <!-- Arrow right -->
    <template v-else-if="name === 'arrow-right'">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </template>

    <!-- Chat / Message -->
    <template v-else-if="name === 'whatsapp'">
      <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
    </template>
  </svg>
</template>
