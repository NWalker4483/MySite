<script setup>
import ShaderBackground from "./components/ShaderBackground.vue";
import Footer from "./components/Footer.vue";
</script>

<template>
  <ShaderBackground />
  <main>
    <div class="content">
      <div class="nav-container">
        <nav class="nav-content">
          <ul>
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/blog">Blog</router-link></li>
            <li><router-link to="/projects">Projects</router-link></li>
            <li><router-link to="/contact">Contact</router-link></li>
          </ul>
          <div class="social-links">
            <a href="https://github.com/NWalker4483" target="_blank" class="social-link">
              <img
                src="@/assets/icons/github.svg"
                alt="GitHub"
                class="social-icon"
              />
            </a>
            <a href="https://www.linkedin.com/in/nile-walker-58a35712a/" target="_blank" class="social-link">
              <img
                src="@/assets/icons/linkedin.svg"
                alt="LinkedIn"
                class="social-icon"
              />
            </a> <a href="https://www.youtube.com/channel/UCMCvyZj4vIjedf1YP7P6w_A" target="_blank" class="social-link">
              <img
                src="@/assets/icons/youtube.svg"
                alt="Youtube"
                class="social-icon"
              />
            </a>
            <!-- <a href="https://twitter.com" target="_blank" class="social-link">
              <img
                src="@/assets/icons/twitter.svg"
                alt="Twitter"
                class="social-icon"
              />
            </a> -->
          </div>
        </nav>
      </div>
      <router-view></router-view>

      <div class="decorative-stars"></div>
    </div>
  </main>
  <!-- <Footer /> -->
</template>

<style>
/* Component-specific styles that can't be moved to global */
main {
  min-height: calc(100vh - 5rem);
  width: 98%;
  margin: 2rem auto;
  background: linear-gradient(
    to right,
    var(--bg-glass) 0%,
    var(--bg-glass-hover) 20%,
    var(--bg-glass-hover) 80%,
    var(--bg-glass) 100%
  );
  backdrop-filter: blur(25px);
  border-radius: 30px;
  border: 1px solid var(--border-light);
  padding: 0;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
}

.content {
  padding: 0 0 4rem;
  overflow: hidden;
}
.decorative-stars {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
  background-image: 
    radial-gradient(1px 1px at 20px 30px, var(--primary-base) 100%, transparent),
    radial-gradient(1px 1px at 40px 70px, var(--text-primary) 100%, transparent),
    radial-gradient(1.5px 1.5px at 170px 90px, var(--primary-base) 100%, transparent),
    radial-gradient(1px 1px at 150px 130px, var(--text-primary) 100%, transparent);
  background-size: 200px 200px;
  opacity: 0.4;
}
.social-icon {
  width: 20px;
  height: 20px;
  filter: invert(1);
}

@media (max-width: 768px) {
  main {
    width: 95%;
  }

  .content {
    padding: 0 0 2rem;
  }
}


/* Navigation */
.nav-container {
  background: rgb(0, 0, 0);
  padding: 1.5rem 4rem;
  border-bottom: 1px solid var(--border-light);
  border-top-left-radius: 30px;
  border-top-right-radius: 30px;
  margin-bottom: 2rem;
}

.nav-content ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  gap: 2rem;
}

.nav-content a {
  color: var(--text-secondary);
  font-size: 0.9rem;
  letter-spacing: 1px;
  transition: color var(--transition-speed);
  text-shadow: none;
}

.nav-content a:hover,
.nav-content a.router-link-active {
  color: var(--primary-base);
}

.nav-content {
  /* max-width:max-content; */
  opacity: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

/* Social Links */
.social-links {
  display: flex;
  gap: 1.5rem;
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.8;
  transition: opacity var(--transition-speed) ease;
}

.social-link:hover {
  opacity: 1;
}

.social-icon {
  width: 24px;
  height: 24px;
  transition: color var(--transition-speed) ease;
}

</style>
