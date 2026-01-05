<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const isVisible = ref(false);
const ticking = ref(false);

const handleScroll = () => {
  if (!ticking.value) {
    window.requestAnimationFrame(() => {
      const scrollPosition = window.scrollY + window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const nearBottom = scrollPosition >= documentHeight - 100;
      isVisible.value = nearBottom;
      ticking.value = false;
    });
    ticking.value = true;
  }
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <footer :class="{ visible: isVisible }" class="footer">
    <div class="footer-content glass-panel">
      <div class="footer-section main-section">
        <h3>MOONBEAM</h3>
        <p>
          Building the future of Web3 technology. Empowering developers to
          create innovative decentralized solutions.
        </p>
        <div class="social-links">
          <a href="mailto:contact@moonbeam.dev" class="social-link">
            <span class="icon">✉</span>
            <span>contact@moonbeam.dev</span>
          </a>
        </div>
      </div>
      <div class="footer-section">
        <h4>Connect</h4>
        <ul>
          <li>
            <a href="https://twitter.com" target="_blank" rel="noopener"
              >Twitter</a
            >
          </li>
          <li>
            <a href="https://discord.com" target="_blank" rel="noopener"
              >Discord</a
            >
          </li>
          <li>
            <a href="https://github.com" target="_blank" rel="noopener"
              >GitHub</a
            >
          </li>
        </ul>
      </div>
      <div class="footer-section">
        <h4>Resources</h4>
        <ul>
          <li><a href="/docs">Documentation</a></li>
          <li><a href="/blog">Blog</a></li>
          <li><a href="/support">Support</a></li>
        </ul>
      </div>
      <div class="decorative-stars"></div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  z-index: 10;
  transform: translateY(100%);
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.footer.visible {
  transform: translateY(0);
}

.footer-content.glass-panel {
  background: rgba(0, 0, 0, 0.85);
  margin: 0;
  border-radius: 20px 20px 0 0;
  padding: 3rem 5%;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 4rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  position: relative;
  overflow: hidden;
}

.decorative-stars {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
  background-image: radial-gradient(
      1px 1px at 20px 30px,
      #5ff3d1 100%,
      transparent
    ),
    radial-gradient(1px 1px at 40px 70px, #ffffff 100%, transparent),
    radial-gradient(1.5px 1.5px at 170px 90px, #5ff3d1 100%, transparent);
  background-size: 200px 200px;
  opacity: 0.1;
}

.main-section {
  position: relative;
  z-index: 1;
}

.footer-section h3 {
  color: #5ff3d1;
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  letter-spacing: 1px;
  position: relative;
  display: inline-block;
}

.footer-section h3::after {
  content: "";
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 40px;
  height: 2px;
  background: #5ff3d1;
  border-radius: 1px;
}

.footer-section h4 {
  color: #5ff3d1;
  font-size: 1.3rem;
  margin-bottom: 1.2rem;
  letter-spacing: 0.5px;
}

.footer-section p {
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.8;
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

.social-links {
  margin-top: 2rem;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  transition: color 0.3s ease;
}

.social-link:hover {
  color: #5ff3d1;
}

.social-link .icon {
  font-size: 1.2rem;
}

.footer-section ul {
  list-style: none;
  padding: 0;
}

.footer-section ul li {
  margin-bottom: 1rem;
}

.footer-section ul li a {
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  transition: all 0.3s ease;
  display: inline-block;
  position: relative;
}

.footer-section ul li a::after {
  content: "";
  position: absolute;
  width: 0;
  height: 1px;
  bottom: -2px;
  left: 0;
  background-color: #5ff3d1;
  transition: width 0.3s ease;
}

.footer-section ul li a:hover {
  color: #5ff3d1;
}

.footer-section ul li a:hover::after {
  width: 100%;
}

@media (max-width: 768px) {
  .footer-content.glass-panel {
    grid-template-columns: 1fr;
    gap: 3rem;
    text-align: center;
    padding: 2.5rem 1.5rem;
  }

  .footer-section h3::after {
    left: 50%;
    transform: translateX(-50%);
  }

  .social-link {
    justify-content: center;
  }
}
</style>
