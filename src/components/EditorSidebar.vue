<script setup lang="ts">
import { useEditorStore } from '@/stores/editor-store'
import { BACKGROUNDS, FRAMES } from '@/utils/editor-constants'

const store = useEditorStore()

const emit = defineEmits<{
  export: []
}>()
</script>

<template>
  <aside class="sidebar">
    <!-- Logo -->
    <div class="logo">
      <span class="logo-icon">✦</span>
      Shotture
    </div>

    <!-- Background -->
    <section>
      <h3 class="section-title">Background</h3>
      <div class="bg-grid">
        <button
          v-for="bg in BACKGROUNDS"
          :key="bg.id"
          class="bg-btn"
          :class="{ active: store.background.id === bg.id }"
          :style="{ background: bg.style }"
          @click="store.setBackground(bg)"
        />
      </div>
    </section>

    <!-- Frame -->
    <section>
      <h3 class="section-title">Frame</h3>
      <div class="frame-btns">
        <button
          v-for="f in FRAMES"
          :key="f.id"
          class="frame-btn"
          :class="{ active: store.frame === f.id }"
          @click="store.setFrame(f.id)"
        >
          {{ f.label }}
        </button>
      </div>
    </section>

    <!-- Padding -->
    <section>
      <h3 class="section-title">
        Padding <span class="value">{{ store.padding }}px</span>
      </h3>
      <input
        type="range"
        min="16"
        max="128"
        :value="store.padding"
        class="slider"
        @input="store.setPadding(Number(($event.target as HTMLInputElement).value))"
      />
    </section>

    <!-- Radius -->
    <section>
      <h3 class="section-title">
        Radius <span class="value">{{ store.radius }}px</span>
      </h3>
      <input
        type="range"
        min="0"
        max="32"
        :value="store.radius"
        class="slider"
        @input="store.setRadius(Number(($event.target as HTMLInputElement).value))"
      />
    </section>

    <div class="spacer" />

    <!-- Export -->
    <button class="export-btn" @click="emit('export')">
      Export PNG
    </button>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 280px;
  border-right: 1px solid #27272a;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  background: #0a0a0c;
}

.logo {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon {
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
}

.section-title {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #71717a;
  margin-bottom: 12px;
  font-weight: 500;
}

.value {
  color: #52525b;
  margin-left: 8px;
}

.bg-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
}

.bg-btn {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: 2px solid transparent;
  cursor: pointer;
  transition: transform 0.15s ease;
}

.bg-btn:hover {
  transform: scale(1.1);
}

.bg-btn.active {
  border-color: #667eea;
}

.frame-btns {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.frame-btn {
  padding: 8px 14px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: #71717a;
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.15s ease;
}

.frame-btn:hover {
  background: #1f1f23;
}

.frame-btn.active {
  background: #27272a;
  color: #fafafa;
}

.slider {
  width: 100%;
  accent-color: #667eea;
  height: 4px;
  border-radius: 2px;
  background: #27272a;
}

.spacer {
  flex: 1;
}

.export-btn {
  padding: 14px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 10px;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  box-shadow: 0 4px 14px rgba(102, 126, 234, 0.4);
}

.export-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5);
}
</style>
