<script setup lang="ts">
import { ref } from 'vue'
import { useEditorStore } from '@/stores/editor-store'
import MacosFrame from './MacosFrame.vue'
import BrowserFrame from './BrowserFrame.vue'

const store = useEditorStore()
const fileInput = ref<HTMLInputElement | null>(null)
const canvasRef = ref<HTMLDivElement | null>(null)

function handleFile(file: File) {
  if (file && file.type.startsWith('image/')) {
    const reader = new FileReader()
    reader.onload = (e) => {
      store.setImage(e.target?.result as string)
    }
    reader.readAsDataURL(file)
  }
}

function handleDrop(e: DragEvent) {
  e.preventDefault()
  const file = e.dataTransfer?.files[0]
  if (file) handleFile(file)
}

function handleInputChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) handleFile(file)
}

function triggerUpload() {
  if (!store.image) {
    fileInput.value?.click()
  }
}

defineExpose({ canvasRef })
</script>

<template>
  <main class="canvas-area">
    <div
      ref="canvasRef"
      class="canvas"
      :style="{
        background: store.background.style,
        padding: store.padding + 'px'
      }"
      @click="triggerUpload"
      @drop="handleDrop"
      @dragover.prevent
    >
      <!-- With image -->
      <template v-if="store.image">
        <div class="image-container">
          <!-- macOS frame -->
          <MacosFrame v-if="store.frame === 'macos'" :radius="store.radius">
            <img :src="store.image" alt="Screenshot" class="screenshot" />
          </MacosFrame>

          <!-- Browser frame -->
          <BrowserFrame v-else-if="store.frame === 'browser'" :radius="store.radius">
            <img :src="store.image" alt="Screenshot" class="screenshot" />
          </BrowserFrame>

          <!-- Shadow only -->
          <img
            v-else-if="store.frame === 'shadow'"
            :src="store.image"
            alt="Screenshot"
            class="screenshot shadow-only"
            :style="{ borderRadius: store.radius + 'px' }"
          />

          <!-- No frame -->
          <img
            v-else
            :src="store.image"
            alt="Screenshot"
            class="screenshot"
            :style="{ borderRadius: store.radius + 'px' }"
          />
        </div>
      </template>

      <!-- Empty state -->
      <template v-else>
        <div class="empty-state">
          <div class="emoji">📸</div>
          <p class="title">Drop screenshot or click to upload</p>
          <p class="subtitle">PNG, JPG up to 10MB</p>
        </div>
      </template>
    </div>

    <input
      ref="fileInput"
      type="file"
      accept="image/*"
      class="hidden"
      @change="handleInputChange"
    />

    <!-- Reset button -->
    <button v-if="store.image" class="reset-btn" @click="store.reset()">
      ↺
    </button>
  </main>
</template>

<style scoped>
.canvas-area {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  background: radial-gradient(circle at 50% 50%, #18181b 0%, #09090b 100%);
  position: relative;
}

.canvas {
  border-radius: 16px;
  min-width: 400px;
  min-height: 300px;
  max-width: 80%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 0 0 1px rgba(255,255,255,0.05), 0 40px 80px -20px rgba(0,0,0,0.5);
}

.canvas:has(.image-container) {
  cursor: default;
}

.image-container {
  max-width: 600px;
}

.screenshot {
  width: 100%;
  display: block;
}

.shadow-only {
  box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);
}

.empty-state {
  text-align: center;
  color: rgba(255,255,255,0.7);
}

.emoji {
  font-size: 48px;
  margin-bottom: 16px;
  filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3));
}

.title {
  margin: 0;
  font-size: 15px;
  font-weight: 500;
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}

.subtitle {
  margin: 8px 0 0;
  font-size: 12px;
  opacity: 0.6;
}

.hidden {
  display: none;
}

.reset-btn {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  border: 1px solid #27272a;
  background: #18181b;
  color: #71717a;
  cursor: pointer;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
}

.reset-btn:hover {
  background: #27272a;
  color: #fafafa;
}
</style>
