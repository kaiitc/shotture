<script setup lang="ts">
import { ref } from 'vue'
import EditorSidebar from '@/components/EditorSidebar.vue'
import EditorCanvas from '@/components/EditorCanvas.vue'
import { exportToPng } from '@/composables/use-export-canvas'

const canvasComponent = ref<InstanceType<typeof EditorCanvas> | null>(null)

async function handleExport() {
  const el = canvasComponent.value?.canvasRef
  if (el) {
    await exportToPng(el, 'shotture-export.png')
  }
}
</script>

<template>
  <div class="app">
    <EditorSidebar @export="handleExport" />
    <EditorCanvas ref="canvasComponent" />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background: #09090b;
  color: #fafafa;
  font-family: 'DM Sans', system-ui, -apple-system, sans-serif;
}

.app {
  min-height: 100vh;
  display: flex;
}
</style>
