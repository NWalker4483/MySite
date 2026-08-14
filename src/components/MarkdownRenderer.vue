<template>
  <div class="markdown-content" v-html="content"></div>
</template>

<script setup>
defineProps({
  content: {
    type: String,
    required: true,
  },
});
</script>

<style scoped>
.markdown-content {
  max-width: 900px;
  margin: 0 auto;
  color: var(--text-secondary);
  font-size: 1.1rem;
  line-height: 1.8;
}

.markdown-content :deep(h1) {
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  color: var(--text-primary);
  border-bottom: 2px solid var(--border-light);
  padding-bottom: 0.5rem;
}

.markdown-content :deep(h2) {
  font-size: 2rem;
  margin: 2rem 0 1rem;
  color: var(--primary-lighter, #7ff5db);
}

.markdown-content :deep(h3) {
  font-size: 1.5rem;
  margin: 1.5rem 0 1rem;
  color: var(--primary-darker, #4ad4b4);
}

.markdown-content :deep(p) {
  margin: 1.2rem 0;
  color: var(--text-secondary);
}

.markdown-content :deep(img) {
  max-width: 100%;
  height: auto;
  margin: 2rem 0;
  border-radius: var(--border-radius, 12px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
}

.markdown-content :deep(a) {
  color: var(--primary-lighter, #7ff5db);
  text-decoration: underline;
  transition: opacity 0.2s ease;
}

.markdown-content :deep(a:hover) {
  opacity: 0.8;
}

.markdown-content :deep(ul),
.markdown-content :deep(ol) {
  margin: 1.2rem 0;
  padding-left: 2rem;
}

.markdown-content :deep(li) {
  margin: 0.5rem 0;
  color: var(--text-secondary);
}

.markdown-content :deep(blockquote) {
  border-left: 4px solid var(--primary-base);
  background: rgba(255, 255, 255, 0.05);
  margin: 1.8rem 0;
  padding: 1rem 1.5rem;
  border-radius: 0 8px 8px 0;
  font-style: italic;
  color: var(--text-muted);
}

.markdown-content :deep(code) {
  background-color: rgba(0, 0, 0, 0.3);
  color: #e0e0e0;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-family: monospace;
  font-size: 0.95em;
  border: 1px solid var(--border-light);
}

.markdown-content :deep(pre) {
  background-color: rgba(0, 0, 0, 0.5);
  padding: 1.2rem;
  border-radius: var(--border-radius, 12px);
  overflow-x: auto;
  margin: 1.8rem 0;
  border: 1px solid var(--border-light);
}

.markdown-content :deep(pre code) {
  background-color: transparent;
  padding: 0;
  border: none;
  color: #818cf8;
}
</style>
