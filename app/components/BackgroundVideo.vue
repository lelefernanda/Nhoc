<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const videoRef = ref<HTMLVideoElement | null>(null)
let watchdogTimer: ReturnType<typeof setInterval> | null = null

function ensurePlayback() {
  const el = videoRef.value
  if (!el || document.visibilityState !== 'visible') return

  el.muted = true
  el.defaultMuted = true
  el.loop = true

  if (el.ended || (el.duration && el.currentTime >= el.duration - 0.08)) {
    el.currentTime = 0
  }

  if (el.paused) {
    el.play().catch(() => {})
  }
}

function handleTimeUpdate() {
  const el = videoRef.value
  if (!el || !el.duration) return
  // Restart slightly before the very last frame to prevent end-of-stream stalls on some MP4 encoders
  if (el.currentTime >= el.duration - 0.08) {
    el.currentTime = 0
    if (el.paused) {
      el.play().catch(() => {})
    }
  }
}

function handleEnded() {
  const el = videoRef.value
  if (!el) return
  el.currentTime = 0
  el.play().catch(() => {})
}

function handlePause() {
  if (document.visibilityState === 'visible') {
    requestAnimationFrame(ensurePlayback)
  }
}

onMounted(() => {
  ensurePlayback()
  document.addEventListener('visibilitychange', ensurePlayback)
  watchdogTimer = setInterval(ensurePlayback, 1200)
})

onUnmounted(() => {
  document.removeEventListener('visibilitychange', ensurePlayback)
  if (watchdogTimer) {
    clearInterval(watchdogTimer)
    watchdogTimer = null
  }
})
</script>

<template>
  <div class="video-bg-layer" aria-hidden="true">
    <video
      ref="videoRef"
      class="video-bg"
      autoplay
      loop
      muted
      playsinline
      preload="auto"
      disablePictureInPicture
      @canplay="ensurePlayback"
      @ended="handleEnded"
      @pause="handlePause"
      @stalled="ensurePlayback"
      @timeupdate="handleTimeUpdate"
    >
      <source
        src="/images/Change_only_the_color_of_dd439937_1080p.mp4"
        type="video/mp4"
      />
    </video>
  </div>
</template>

<style scoped>
.video-bg-layer {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  background-color: #160c18;
  pointer-events: none;
}

.video-bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: brightness(1.1) contrast(1.08) saturate(1.26);
}
</style>
