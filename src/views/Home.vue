<template>
  <div class="page-container">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hook">
            <span v-for="(char, index) in 'WELCOME TO MY WORK'" 
                  :key="index" 
                  :class="['jitter-letter', `jitter${index % 3 + 1}`]"
                  :style="{ '--delay': `${index * 0.1}s` }">
              {{ char === ' ' ? '\u00A0' : char }}
            </span>
          </h1>
          <p class="hero-intro">
            I'm glad to see you stop by. I've been a <strong>developer</strong>, <strong>researcher</strong>, and <strong>all-around maker</strong> for over a decade now, and I'm always delving into new areas.
            Feel free to peruse some of my personal projects and reach out if you have any questions.
          </p>
        </div>
        <div class="hero-image">
          <img src="/src/assets/ME.png" alt="Profile" class="profile-image" />
        </div>
      </div>
    </section>

    <!-- Latest Work Section -->
    <section class="work-section">
      <h2 class="section-title">FEATURED PROJECTS</h2>
      <div class="grid grid-4">
        <router-link 
          v-for="project in projects" 
          :key="project.path"
          :to="`/projects/${project.path.match(/([^/]+)\.md$/)[1]}`"
          class="glass-panel project-card"
        >
          <img
            :src="project.frontmatter.image?.replace('/src/', '') || `/api/placeholder/300/150?random=${project.id}`"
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

    <!-- Contact Section -->
    <section class="contact-section">
      <h2 class="section-title">GET IN TOUCH</h2>
      <div class="contact-content glass-panel">
        <p class="contact-text">
          Interested in collaborating or just want to say hi? I'm always open to discussing new projects and opportunities.
        </p>
        <router-link to="/contact" class="contact-button">
          Let's Connect
        </router-link>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  data() {
    return {
      projects: [
        {
          id: 1,
          path: 'ai-research-platform.md',
          frontmatter: {
            title: "AI Research Platform",
            description: "A platform for conducting and analyzing machine learning experiments",
            image: "/api/placeholder/300/150"
          }
        },
        {
          id: 2,
          path: 'neural-viz.md',
          frontmatter: {
            title: "Neural Network Visualizer",
            description: "Interactive visualization tool for understanding deep learning architectures",
            image: "/api/placeholder/300/150"
          }
        },
        {
          id: 3,
          path: 'data-dashboard.md',
          frontmatter: {
            title: "Data Analysis Dashboard",
            description: "Real-time analytics dashboard for big data processing",
            image: "/api/placeholder/300/150"
          }
        },
        {
          id: 4,
          path: 'ml-library.md',
          frontmatter: {
            title: "Machine Learning Library",
            description: "Custom ML library with optimized implementations of popular algorithms",
            image: "/api/placeholder/300/150"
          }
        }
      ]
    }
  }
}
</script>

<style scoped>
/* Updated hero section styles */
@keyframes jitter1 {
  0% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(-2px, 1px) rotate(-0.5deg); }
  50% { transform: translate(1px, -1px) rotate(0.5deg); }
  75% { transform: translate(-1px, 0px) rotate(0deg); }
  100% { transform: translate(0, 0) rotate(0deg); }
}

@keyframes jitter2 {
  0% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(1px, -1px) rotate(0.5deg); }
  50% { transform: translate(-1px, 1px) rotate(-0.5deg); }
  75% { transform: translate(0px, -1px) rotate(0deg); }
  100% { transform: translate(0, 0) rotate(0deg); }
}

@keyframes jitter3 {
  0% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(-1px, 0px) rotate(-0.3deg); }
  50% { transform: translate(1px, 1px) rotate(0.3deg); }
  75% { transform: translate(0px, -1px) rotate(0deg); }
  100% { transform: translate(0, 0) rotate(0deg); }
}

.jitter-letter {
  display: inline-block;
  animation-duration: 0.35s;
  animation-iteration-count: infinite;
  animation-timing-function: linear;
}

.jitter1 {
  animation-name: jitter1;
  animation-delay: var(--delay);
}

.jitter2 {
  animation-name: jitter2;
  animation-delay: calc(var(--delay) + 0.1s);
}

.jitter3 {
  animation-name: jitter3;
  animation-delay: calc(var(--delay) + 0.2s);
}

.hook {
  color: var(--text-primary);
  font-size: 4.5rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 2px;
  white-space: nowrap;
}

/* Hero Section Styles */
.hero-section {
  display: flex;
  align-items: center;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: var(--max-width);
  display: flex;
  align-items: center;
  gap: 4rem;
}

.hero-image {
  flex-shrink: 0;
}

.profile-image {
  width: 500px;
  height: 600px;
  border-radius: 5%;
  object-fit: cover;
  border: 3px solid var(--primary-base);
  box-shadow: 0 0 20px var(--shadow-hover);
}

.hero-intro {
  color: var(--text-primary);
  font-size: 1.75rem;
  line-height: 1.8;
  margin-top: 2rem;
}

/* Latest Work Section Styles */
.section-title {
  font-size: 2.5rem;
  color: var(--text-primary);
  margin-bottom: 2rem;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.grid {
  display: grid;
  gap: 2rem;
}

.grid-4 {
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  max-width: var(--max-width);
  margin: 0 auto;
}

.glass-panel {
  background: var(--bg-glass);
  backdrop-filter: blur(10px);
  border-radius: var(--border-radius);
  overflow: hidden;
  border: 1px solid var(--border-light);
}

.project-card {
  padding: 0;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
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

/* Contact Section Styles */
.contact-section {
  margin: 6rem auto;
  max-width: var(--max-width);
  text-align: center;
}

.contact-content {
  padding: 4rem 2rem;
  margin-top: 3rem;
}

.contact-text {
  font-size: 1.5rem;
  color: var(--text-primary);
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.contact-button {
  display: inline-block;
  padding: 1rem 2rem;
  font-size: 1.2rem;
  color: var(--text-primary);
  background: var(--primary-base);
  border-radius: var(--border-radius);
  text-decoration: none;
  transition: all 0.3s ease;
}

.contact-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

/* Responsive Styles */
@media (max-width: 768px) {
  .hero-content {
    flex-direction: column;
    text-align: center;
  }

  .hero-section h1 {
    font-size: 3rem;
  }

  .profile-image {
    width: 250px;
    height: 300px;
  }

  .section-title {
    font-size: 2rem;
  }

  .grid-4 {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 1400px) {
  .grid-4 {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  }
}

@media (max-width: 1200px) {
  .grid-4 {
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    padding: 0 2rem;
  }
}

@media (max-width: 900px) {
  .grid-4 {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  }
}
</style>