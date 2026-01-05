<template>
  <section>
    <div class="glass-panel blog-post">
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
  content.value = await loadMarkdownContent("blog", route.params.slug);
});
</script>

<style>
/* Component-specific styles */
.blog-post {
  padding: 2rem;
}

/* Style markdown content */
.blog-post :deep(h1) {
  color: var(--primary-color);
  font-size: 2.5rem;
  margin-bottom: 2rem;
}

.blog-post :deep(h2) {
  color: var(--primary-color);
  font-size: 2rem;
  margin: 2rem 0 1rem;
}

.blog-post :deep(h3) {
  color: var(--primary-color);
  font-size: 1.5rem;
  margin: 1.5rem 0 1rem;
}

.blog-post :deep(p) {
  margin: 1rem 0;
  line-height: 1.8;
}

.blog-post :deep(a) {
  color: var(--primary-color);
  text-decoration: none;
  transition: opacity var(--transition-speed);
}

.blog-post :deep(a:hover) {
  opacity: 0.8;
}

.blog-post :deep(code) {
  background: rgba(0, 0, 0, 0.2);
  padding: 0.2em 0.4em;
  border-radius: 3px;
  font-size: 0.9em;
}

.blog-post :deep(pre code) {
  display: block;
  padding: 1rem;
  overflow-x: auto;
}

.blog-post :deep(blockquote) {
  border-left: 4px solid var(--primary-color);
  margin: 1.5rem 0;
  padding-left: 1rem;
  color: rgba(255, 255, 255, 0.8);
}

.blog-post :deep(ul),
.blog-post :deep(ol) {
  margin: 1rem 0;
  padding-left: 2rem;
}

.blog-post :deep(li) {
  margin: 0.5rem 0;
}

.blog-post :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: var(--border-radius);
  margin: 1.5rem 0;
}
</style>
