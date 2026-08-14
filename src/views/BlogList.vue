<template>
  <section>
    <h2 class="section-title">Blog Posts</h2>
    <div class="grid grid-4">
      <router-link 
        v-for="post in posts" 
        :key="post.id"
        :to="`/blog/${post.slug}`"
        class="glass-panel blog-card"
      >
        <img
          :src="post.image"
          :alt="post.title"
          class="blog-image"
        />
        <div class="blog-content">
          <h3>{{ post.title }}</h3>
          <p>{{ post.description }}</p>
          <div class="blog-meta">
            <span v-if="post.date" class="date">{{ formatDate(post.date) }}</span>
          </div>
        </div>
      </router-link>
    </div>
  </section>
</template>

<script>
import { cmsService } from '../services/cms';

export default {
  data() {
    return {
      posts: []
    }
  },

  methods: {
    formatDate(dateStr) {
      if (!dateStr) return '';
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
  },

  async created() {
    try {
      const data = await cmsService.getPosts();
      this.posts = data.map(p => ({
        id: p.id,
        slug: p.slug,
        title: p.title?.rendered || '',
        description: p.excerpt?.rendered?.replace(/<[^>]+>/g, '').trim() || '',
        date: p.date,
        image: p._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/src/assets/watergun.png'
      }));
    } catch (error) {
      console.error('Error loading blog posts:', error);
    }
  }
}
</script>

<style scoped>
.section-title {
  font-size: 2.5rem;
  color: var(--text-primary);
  margin-bottom: 2rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  text-align: center;
}

.grid {
  display: grid;
  gap: 2rem;
  padding: 2rem;
}

.grid-4 {
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  max-width: var(--max-width);
  margin: 0 auto;
}

.blog-card {
  padding: 0;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
}

.blog-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
}

.blog-image {
  width: 100%;
  aspect-ratio: 16/9;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.blog-card:hover .blog-image {
  transform: scale(1.05);
}

.blog-content {
  padding: 1.5rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.blog-content h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  color: var(--text-primary);
}

.blog-content p {
  color: var(--text-secondary);
  line-height: 1.6;
}

.blog-meta {
  margin-top: auto;
  display: flex;
  gap: 1rem;
  color: var(--text-muted);
  font-size: 0.9rem;
}

.date {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

@media (max-width: 1400px) {
  .grid-4 {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  }
}

@media (max-width: 1200px) {
  .grid-4 {
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  }
}

@media (max-width: 900px) {
  .grid-4 {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  }
}

@media (max-width: 768px) {
  .section-title {
    font-size: 2rem;
  }

  .grid-4 {
    grid-template-columns: 1fr;
    padding: 1rem;
  }
}
</style>
