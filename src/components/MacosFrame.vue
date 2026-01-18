<script setup lang="ts">
defineProps<{
  radius: number
}>()
</script>

<template>
  <div class="macos-frame" :style="{ borderRadius: radius + 'px' }">
    <div class="titlebar">
      <div class="btn red" />
      <div class="btn yellow" />
      <div class="btn green" />
    </div>
    <slot />
  </div>
</template>

<style scoped>
.macos-frame {
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.1);
  background: #1c1c1e;
}

.titlebar {
  height: 28px;
  background: linear-gradient(180deg, #3a3a3c 0%, #2c2c2e 100%);
  display: flex;
  align-items: center;
  padding: 0 12px;
  gap: 8px;
}

.btn {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.red { background: #ff5f57; }
.yellow { background: #febc2e; }
.green { background: #28c840; }
</style>
