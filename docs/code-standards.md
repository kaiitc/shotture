# Code Standards

## File Naming
- Components: `PascalCase.vue` (e.g., `ImageEditor.vue`)
- Composables: `use-kebab-case.ts` (e.g., `use-canvas-editor.ts`)
- Utils: `kebab-case.ts` (e.g., `image-utils.ts`)
- Types: `kebab-case.ts` (e.g., `editor-types.ts`)

## Vue Components
- Use `<script setup lang="ts">` syntax
- Props with TypeScript interfaces
- Emit events with type definitions

## TypeScript
- Strict mode enabled
- No `any` types unless absolutely necessary
- Prefer interfaces over types for objects

## Styling
- Scoped styles in components
- CSS variables for theming
- Mobile-first responsive design

## Git Commits
- Use conventional commits: `feat:`, `fix:`, `refactor:`, `docs:`
