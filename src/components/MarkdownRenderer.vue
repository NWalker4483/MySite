<template>
  <div class="markdown-content" v-html="renderedContent"></div>
</template>

<script setup>
import { computed } from "vue";
import MarkdownIt from "markdown-it";

import mdItObsidianCallouts from 'markdown-it-obsidian-callouts';
// import obsidianImages from 'markdown-it-obsidian-images';
const props = defineProps({
  content: {
    type: String,
    required: true,
  },
});

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
});
// md.use(mdItObsidianCallouts);
// md.use(mdItObsidianImages);

const renderedContent = computed(() => {
  return md.render(props.content);
});
</script>

<style scoped>
.markdown-content {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.markdown-content :deep(h1) {
  font-size: 2.5em;
  margin-bottom: 1em;
  color: var(--color-text);
}

.markdown-content :deep(h2) {
  font-size: 2em;
  margin: 1.5em 0 1em;
  color: var(--color-text);
}

.markdown-content :deep(h3) {
  font-size: 1.5em;
  margin: 1.5em 0 1em;
  color: var(--color-text);
}

.markdown-content :deep(p) {
  margin: 1em 0;
  line-height: 1.6;
  color: var(--color-text);
}

.markdown-content :deep(img) {
  max-width: 100%;
  height: auto;
  margin: 2em 0;
  border-radius: 8px;
}

.markdown-content :deep(a) {
  color: var(--color-primary);
  text-decoration: none;
}

.markdown-content :deep(a:hover) {
  text-decoration: underline;
}

.markdown-content :deep(ul),
.markdown-content :deep(ol) {
  margin: 1em 0;
  padding-left: 2em;
}

.markdown-content :deep(li) {
  margin: 0.5em 0;
  color: var(--color-text);
}

.markdown-content :deep(blockquote) {
  border-left: 4px solid var(--color-border);
  margin: 1.5em 0;
  padding-left: 1em;
  font-style: italic;
}

.markdown-content :deep(code) {
  background-color: var(--color-background-soft);
  padding: 0.2em 0.4em;
  border-radius: 3px;
  font-family: monospace;
}

.markdown-content :deep(pre) {
  background-color: var(--color-background-soft);
  padding: 1em;
  border-radius: 8px;
  overflow-x: auto;
  margin: 1.5em 0;
}

.markdown-content :deep(pre code) {
  background-color: transparent;
  padding: 0;
}
</style>
