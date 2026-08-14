<template>
  <section class="container">
    <router-link to="/projects" class="back-link">&larr; Back to Projects</router-link>
    <div v-if="project" class="glass-panel project-detail">
      <header class="project-header">
        <h1 class="project-title">{{ project.title }}</h1>
        <p v-if="project.excerpt" class="project-excerpt">{{ project.excerpt }}</p>
      </header>

      <div v-if="project.image" class="featured-image-wrapper">
        <img :src="project.image" :alt="project.title" class="featured-image" />
      </div>

      <MarkdownRenderer :content="project.content" />
    </div>

    <div v-else-if="loading" class="glass-panel loading">
      Loading project...
    </div>

    <div v-else class="glass-panel error">
      <h2>Project Not Found</h2>
      <p>Sorry, the project you are looking for does not exist or could not be loaded.</p>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import MarkdownRenderer from "../components/MarkdownRenderer.vue";
import { cmsService } from "../services/cms";

const route = useRoute();
const project = ref(null);
const loading = ref(true);

const fetchProject = async (slug) => {
  loading.value = true;
  try {
    const data = await cmsService.getProjectBySlug(slug);
    if (data) {
      project.value = {
        title: data.title?.rendered || '',
        excerpt: data.excerpt?.rendered?.replace(/<[^>]+>/g, '').trim() || '',
        content: data.content?.rendered || '',
        image: data._embedded?.['wp:featuredmedia']?.[0]?.source_url || null
      };
    } else {
      project.value = null;
    }
  } catch (error) {
    console.error('Error loading project:', error);
    project.value = null;
  } finally {
    loading.value = false;
  }
};

onMounted(() => fetchProject(route.params.slug));
watch(() => route.params.slug, (newSlug) => {
  if (newSlug) fetchProject(newSlug);
});
</script>

<style scoped>
.back-link {
  display: inline-block;
  margin-bottom: 1.5rem;
  color: var(--primary-lighter, #7ff5db);
  font-size: 1.1rem;
  text-decoration: none;
  transition: transform 0.2s ease;
}

.back-link:hover {
  transform: translateX(-5px);
}

.project-detail {
  padding: 3rem;
  max-width: 900px;
  margin: 0 auto;
}

.project-header {
  margin-bottom: 2rem;
  text-align: center;
}

.project-title {
  font-size: 3rem;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
  line-height: 1.2;
}

.project-excerpt {
  color: var(--text-secondary);
  font-size: 1.2rem;
  margin-top: 0.5rem;
}

.featured-image-wrapper {
  margin-bottom: 2.5rem;
  text-align: center;
}

.featured-image {
  width: 100%;
  max-height: 450px;
  object-fit: cover;
  border-radius: var(--border-radius, 16px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
}

.loading, .error {
  text-align: center;
  padding: 3rem;
  color: var(--text-primary);
}

@media (max-width: 768px) {
  .project-detail {
    padding: 1.5rem;
  }

  .project-title {
    font-size: 2rem;
  }
}
</style>
