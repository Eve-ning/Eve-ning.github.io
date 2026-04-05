<template>
  <div>
    <HeroTextComp
        :taglines="[
        'Music will define Movement.',
        'We are the artists, performers & the performance.'
      ]"
        title="express"
    />

    <div class="express-container container-fluid row g-3 g-md-4">
      <div
          v-for="(song, ix) of songs"
          :key="song.title"
          class="col-12 col-md-6"
      >
        <div :class="['song-preview-card', { 'song-preview-right': ix % 2 === 0 }]">
          <span class="song-number">{{ ix + 1 }}</span>
          <h2 class="song-title">{{ song.title }}</h2>
          <h3 class="song-artist">{{ song.artist }}</h3>
          <p class="song-version">{{ song.version }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import {defineComponent} from "vue";
import {EXPRESS_SONGS} from "@/data/vsrg.express";
import HeroTextComp from "@/components/HeroTextComp.vue";

export default defineComponent({
  name: "VsrgExpressComp",
  components: {
    HeroTextComp,
  },
  computed: {
    songs() {
      return EXPRESS_SONGS;
    }
  }
});
</script>

<style scoped>
.express-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem 4rem;
}

.song-preview-card {
  padding: 2rem;
  background: var(--bg-card);
  border-radius: 12px;
  border: 1px solid var(--border-soft);
  border-bottom: 3px solid var(--accent-primary);
  text-align: left;
  height: 100%;
  transition: all 0.2s ease;
}

.song-preview-right {
  text-align: right;
}

.song-preview-card:hover {
  border-color: var(--accent-primary);
  transform: translateY(-2px);
  box-shadow: var(--shadow-card);
}

.song-number {
  display: block;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-quaternary);
  margin-bottom: 0.75rem;
}

.song-title {
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-heading);
  margin: 0 0 0.75rem 0;
  letter-spacing: -0.01em;
  line-height: 1.2;
}

.song-artist {
  font-size: 1.25rem;
  color: var(--text-muted);
  margin: 0 0 0.5rem 0;
  font-weight: 500;
}

.song-version {
  font-size: 1rem;
  font-style: italic;
  color: var(--text-quaternary);
  margin: 0;
}

/* Mobile optimizations */
@media (max-width: 767.98px) {
  .express-container {
    padding: 0 0.5rem 2rem;
  }

  .song-preview-card {
    padding: 1.5rem;
    text-align: left !important;
  }

  .song-preview-right {
    text-align: left;
  }

  .song-title {
    font-size: 1.5rem;
  }

  .song-artist {
    font-size: 1.125rem;
  }

  .song-number {
    font-size: 1.25rem;
  }
}

/* Tablet adjustments */
@media (min-width: 768px) and (max-width: 991.98px) {
  .song-title {
    font-size: 1.75rem;
  }
}
</style>
