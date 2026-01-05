<template>
  <section>
    <h2 class="section-title">Projects</h2>
    <div class="grid grid-4">
      <router-link 
        v-for="project in projects" 
        :key="project.path"
        :to="`/projects/${project.path.match(/([^/]+)\.md$/)[1]}`"
        class="glass-panel project-card"
      >
        <img
          :src="project.frontmatter.image?.replace('/src/', '') || `https://picsum.photos/300/150?random=${project.id}`"
          :alt="project.frontmatter.title"
          class="project-image"
        />
        <div class="project-content">
          <h3>{{ project.frontmatter.title }}</h3>
          <p>{{ project.frontmatter.description }}</p>
        </div>
      </router-link>
    </div>
  </section>
</template>

<script>
export default {
  data() {
    return {
      projects: []
    }
  },

  async created() {
    try {
      // Import all markdown files from the projects directory
      const projectFiles = import.meta.glob('@/content/projects/*.md', { 
        eager: true,
        as: 'raw'
      })

      // Transform the imported files into project entries
      const projectEntries = Object.entries(projectFiles).map(([path, rawContent], index) => {
        // Extract frontmatter between --- markers
        const frontmatterMatch = rawContent.match(/^---\n([\s\S]*?)\n---/)
        let frontmatter = {}
        
        if (frontmatterMatch) {
          const frontmatterText = frontmatterMatch[1]
          frontmatterText.split('\n').forEach(line => {
            const colonIndex = line.indexOf(':')
            if (colonIndex !== -1) {
              const key = line.slice(0, colonIndex).trim()
              const value = line.slice(colonIndex + 1).trim()
              frontmatter[key] = value
            }
          })
        }
        
        return {
          id: index + 1,
          path,
          frontmatter
        }
      })

      // Sort by order if available, then by title
      this.projects = projectEntries.sort((a, b) => {
        const orderA = parseInt(a.frontmatter.order) || 0
        const orderB = parseInt(b.frontmatter.order) || 0
        return orderA - orderB || (a.frontmatter.title || '').localeCompare(b.frontmatter.title || '')
      })
    } catch (error) {
      console.error('Error loading projects:', error)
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

.project-card {
  padding: 0;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
}

.project-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
}

.project-image {
  width: 100%;
  aspect-ratio: 16/9;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.project-card:hover .project-image {
  transform: scale(1.05);
}

.project-content {
  padding: 1.5rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.project-content h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  color: var(--text-primary);
}

.project-content p {
  color: var(--text-secondary);
  line-height: 1.6;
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
