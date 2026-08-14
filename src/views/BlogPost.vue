<template>
  <section class="container">
    <router-link to="/blog" class="back-link">&larr; Back to Blog</router-link>
    <div v-if="post" class="glass-panel blog-post">
      <header class="post-header">
        <h1 class="post-title">{{ post.title }}</h1>
        <div v-if="post.date" class="post-meta">
          <span>Published on {{ formatDate(post.date) }}</span>
        </div>
      </header>

      <div v-if="post.image" class="featured-image-wrapper">
        <img :src="post.image" :alt="post.title" class="featured-image" />
      </div>

      <MarkdownRenderer :content="post.content" />
    </div>

    <div v-else-if="loading" class="glass-panel loading">
      Loading post...
    </div>

    <div v-else class="glass-panel error">
      <h2>Post Not Found</h2>
      <p>Sorry, the post you are looking for does not exist or could not be loaded.</p>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import MarkdownRenderer from "../components/MarkdownRenderer.vue";
import { cmsService } from "../services/cms";

const route = useRoute();
const post = ref(null);
const loading = ref(true);

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const fetchPost = async (slug) => {
  loading.value = true;
  try {
    const data = await cmsService.getPostBySlug(slug);
    if (data) {
      post.value = {
        title: data.title?.rendered || '',
        content: data.content?.rendered || '',
        date: data.date,
        image: data._embedded?.['wp:featuredmedia']?.[0]?.source_url || null
      };
    } else {
      post.value = null;
    }
  } catch (error) {
    console.error('Error loading blog post:', error);
    post.value = null;
  } finally {
    loading.value = false;
  }
};

onMounted(() => fetchPost(route.params.slug));
watch(() => route.params.slug, (newSlug) => {
  if (newSlug) fetchPost(newSlug);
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

.blog-post {
  padding: 3rem;
  max-width: 900px;
  margin: 0 auto;
}

.post-header {
  margin-bottom: 2rem;
  text-align: center;
}

.post-title {
  font-size: 3rem;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
  line-height: 1.2;
}

.post-meta {
  color: var(--text-muted);
  font-size: 1rem;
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
  .blog-post {
    padding: 1.5rem;
  }

  .post-title {
    font-size: 2rem;
  }
}
</style>
