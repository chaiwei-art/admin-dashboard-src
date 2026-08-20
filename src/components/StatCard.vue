<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  icon: { type: String, default: '' },
  color: { type: String, default: 'var(--tg-primary)' },
  sub: { type: String, default: '' },
})
</script>

<template>
  <div class="stat-card card">
    <div class="sc-icon" :style="{ background: color + '1f' }">{{ icon }}</div>
    <div class="sc-body">
      <div class="sc-label">{{ label }}</div>
      <div class="sc-value">{{ value }}</div>
      <div class="sc-sub">{{ sub }}</div>
    </div>
  </div>
</template>

<style scoped>
.stat-card { display: flex; align-items: center; gap: 16px; }
.sc-icon {
  width: 52px; height: 52px; border-radius: 14px; display: flex; align-items: center; justify-content: center;
  font-size: 24px; flex-shrink: 0;
}
.sc-label { font-size: 13px; color: var(--tg-text-muted); }
.sc-value { font-size: 26px; font-weight: 700; margin: 4px 0; }
.sc-sub { font-size: 12px; color: var(--tg-text-muted); }
</style>