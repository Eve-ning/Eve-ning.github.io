<template>
  <div>
    <HeroTextComp
        :taglines="[
        'Music will define Movement.',
        'We are the artists, performers & the performance.'
      ]"
        title="express"
    />

    <div class="container express-container">
      <div class="song-grid">
        <article v-for="(song, ix) of songs" :key="song.title" class="song-preview-card">
          <div class="song-card-meta">
            <span class="song-number">{{ String(ix + 1).padStart(2, "0") }}</span>
            <span class="song-stage">{{ song.stage }}</span>
          </div>
          <h2 class="song-title">{{ song.title }}</h2>
          <p class="song-artist">{{ song.artist }}</p>
          <p class="song-description">{{ song.desc }}</p>
          <div class="song-version">
            <i aria-hidden="true" class="bi bi-disc"></i>
            <span>{{ song.version }}</span>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import {EXPRESS_SONGS} from "@/data/vsrg.express";
import HeroTextComp from "@/components/HeroTextComp.vue";

const songs = EXPRESS_SONGS;
</script>

<style scoped>
.express-container {
  max-width: 1100px;
  padding-bottom: 5rem;
}

.song-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 400px), 1fr));
  gap: clamp(1rem, 2.5vw, 1.5rem);
}

.song-preview-card {
  display: flex;
  flex-direction: column;
  padding: clamp(1.25rem, 3vw, 1.75rem);
  background: var(--bg-card);
  border-radius: 1rem;
  border: 1px solid var(--border-color);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.song-preview-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-3px);
  box-shadow: var(--shadow-card-elevated);
}

.song-card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.song-number {
  color: var(--color-primary);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.song-stage {
  padding: 0.3rem 0.7rem;
  border: 1px solid var(--border-color);
  border-radius: 999px;
  background: var(--bg-secondary);
  color: var(--text-secondary);
  font-size: 0.75rem;
  font-weight: 600;
}

.song-title {
  margin-bottom: 0.35rem;
  font-weight: 700;
  color: var(--text-primary);
  font-size: clamp(1.3rem, 3vw, 1.6rem);
  line-height: 1.25;
}

.song-artist {
  margin-bottom: 1rem;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.song-description {
  flex: 1;
  margin-bottom: 1.25rem;
  color: var(--text-secondary);
  line-height: 1.65;
}

.song-version {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin: auto 0 0;
  padding-top: 1rem;
  border-top: 1px solid var(--border-color);
  color: var(--text-primary);
  font-size: 0.9rem;
  font-weight: 600;
}

.song-version i {
  color: var(--color-primary);
}

@media (max-width: 575px) {
  .express-container {
    padding-bottom: 3rem;
  }

  .song-description {
    font-size: 0.95rem;
  }
}
</style>
