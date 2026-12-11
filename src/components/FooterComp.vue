<template>
  <footer :data-bs-theme="isDark ? 'dark' : 'light'" class="site-footer">
    <div class="footer-inner">
      <span class="footer-note">Find me elsewhere</span>
      <router-link class="footer-design" to="/design-system/">Design</router-link>
      <div class="footer-links">
      <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          :aria-label="link.name"
          class="footer-link"
          rel="noopener noreferrer"
          target="_blank"
      >
        <i :class="link.logo" aria-hidden="true" class="bi"></i>
      </a>
      </div>
    </div>
  </footer>
</template>

<script lang="ts" setup>
import {useTheme} from "@/composables/useTheme";

type FooterLink = {
  href: string;
  logo: string;
  name: string;
};

const {isDark} = useTheme();

const links: FooterLink[] = [
  {href: "https://www.linkedin.com/in/jcrq/", logo: "bi-linkedin", name: "LinkedIn"},
  {href: "https://twitter.com/dev_evening", logo: "bi-twitter", name: "Twitter"},
  {href: "https://github.com/Eve-ning/", logo: "bi-github", name: "GitHub"},
  {href: "https://www.pixiv.net/en/users/9885588", logo: "bi-brush", name: "pixiv"},
];
</script>

<style scoped>
.site-footer {
  border-top: 1px solid var(--border-color);
  background: var(--bg-card);
}

.footer-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  min-height: 5rem;
  max-width: 1200px;
  align-items: center;
  gap: 1rem;
  margin: 0 auto;
  padding: 0.9rem clamp(1rem, 3vw, 2rem);
}

.footer-note {
  justify-self: start;
  color: var(--text-secondary);
  font-family: var(--font-body);
  font-size: var(--type-caption);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.footer-design {
  justify-self: center;
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: var(--type-caption);
  letter-spacing: 0.08em;
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-design:hover { color: var(--color-primary); }

.footer-design:focus-visible {
  border-radius: var(--radius-control);
  outline: 2px solid var(--focus-ring);
  outline-offset: 3px;
}

.footer-links {
  display: flex;
  justify-self: end;
  align-items: center;
  gap: 0.6rem;
}

.footer-link {
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  place-items: center;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-round);
  color: var(--text-secondary);
  font-size: 1rem;
  text-decoration: none;
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.footer-link:hover {
  transform: translateY(-2px);
  border-color: var(--color-primary);
  background: var(--bg-secondary);
  color: var(--color-primary);
}

.footer-link:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 3px;
}

@media (max-width: 480px) {
  .footer-inner {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    padding-top: 1rem;
    padding-bottom: 1rem;
  }

  .footer-note,
  .footer-links { justify-self: center; }
}
</style>
