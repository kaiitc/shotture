<script setup lang="ts">
defineProps<{
  radius: number
}>()
</script>

<template>
  <div class="browser-frame" :style="{ borderRadius: radius + 'px' }">
    <div class="toolbar">
      <div class="btns">
        <div class="btn red" />
        <div class="btn yellow" />
        <div class="btn green" />
      </div>
      <div class="address-bar">localhost:3000</div>
    </div>
    <slot />
  </div>
</template>

<style scoped>
.browser-frame {
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.1);
  background: #1c1c1e;
}

.toolbar {
  height: 40px;
  background: linear-gradient(180deg, #3a3a3c 0%, #2c2c2e 100%);
  display: flex;
  align-items: center;
  padding: 0 12px;
  gap: 12px;
}

.btns {
  display: flex;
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

.address-bar {
  flex: 1;
  height: 26px;
  background: #1c1c1e;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  font-size: 12px;
  font-family: 'SF Mono', Menlo, monospace;
}
</style>
