<template>
  <section>
    <div class="glass-panel project-content">
      <MarkdownRenderer :content="content" />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import MarkdownRenderer from "../components/MarkdownRenderer.vue";
import { loadMarkdownContent } from "../utils/markdown";

const route = useRoute();
const content = ref("");

onMounted(async () => {
  content.value = await loadMarkdownContent("projects", route.params.slug);
});
</script>

<style>
/* Component-specific styles */
.project-content {
  padding: 2rem;
}

/* Style markdown content - keeping consistent with blog post styling */
.project-content :deep(h1) {
  color: var(--primary-base);
  font-size: 2.5rem;
  margin-bottom: 2rem;
}

.project-content :deep(h2) {
  color: var(--primary-base);
  font-size: 2rem;
  margin: 2rem 0 1rem;
}

.project-content :deep(h3) {
  color: var(--primary-base);
  font-size: 1.5rem;
  margin: 1.5rem 0 1rem;
}

.project-content :deep(p) {
  margin: 1rem 0;
  line-height: 1.8;
}

.project-content :deep(a) {
  color: var(--primary-base);
  text-decoration: none;
  transition: opacity var(--transition-speed);
}

.project-content :deep(a:hover) {
  opacity: 0.8;
}

.project-content :deep(code) {
  background: var(--bg-glass);
  padding: 0.2em 0.4em;
  border-radius: 3px;
  font-size: 0.9em;
}

.project-content :deep(pre code) {
  display: block;
  padding: 1rem;
  overflow-x: auto;
}

.project-content :deep(blockquote) {
  border-left: 4px solid var(--primary-base);
  margin: 1.5rem 0;
  padding-left: 1rem;
  color: var(--text-secondary);
}

.project-content :deep(ul),
.project-content :deep(ol) {
  margin: 1rem 0;
  padding-left: 2rem;
}

.project-content :deep(li) {
  margin: 0.5rem 0;
}

.project-content :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: var(--border-radius);
  margin: 1.5rem 0;
}
</style>
