<template>
  <div>
    <HeroTextComp
        eyebrow="VSRG / TRACK NOTES"
        :taglines="[
        'Music will define Movement.',
        'We are the artists, performers & the performance.'
      ]"
        section="vsrg"
        title="express"
    />

    <EditorialSection
        index="01 / Track index"
        section-id="track-index"
        title="Track index"
        class="editorial-container"
    >
      <template #ornament>
          <svg aria-hidden="true" class="express-ornament" fill="none" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="44" stroke="currentColor"/>
            <circle cx="60" cy="60" r="29" stroke="currentColor" stroke-dasharray="2 5"/>
            <path d="M60 16v88M16 60h88" opacity=".55" stroke="currentColor"/>
            <path d="M60 8c0 6 3 9 9 9-6 0-9 3-9 9 0-6-3-9-9-9 6 0 9-3 9-9Z" fill="currentColor"/>
          </svg>
      </template>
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
    </EditorialSection>
  </div>
</template>
<script lang="ts" setup>
import EditorialSection from "@/components/EditorialSection.vue";
import {EXPRESS_SONGS} from "@/data/vsrg.express";
import HeroTextComp from "@/components/HeroTextComp.vue";

const songs = EXPRESS_SONGS;
</script>

<style scoped>
.express-ornament {
  display: block;
  color: var(--color-accent);
}

.song-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: clamp(1rem, 2.5vw, 1.5rem);
  min-width: 0;
}

.song-preview-card {
  display: flex;
  flex-direction: column;
  padding: clamp(1.25rem, 3vw, 1.75rem);
  background:
    linear-gradient(145deg, color-mix(in srgb, var(--bg-card) 88%, var(--bg-secondary)), var(--bg-card));
  border-radius: var(--radius-surface);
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
  font-family: var(--font-body);
  font-size: var(--type-caption);
  font-weight: 500;
  letter-spacing: 0.14em;
}

.song-stage {
  padding: 0.3rem 0.7rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-control);
  background: var(--bg-secondary);
  color: var(--text-secondary);
  font-size: var(--type-caption);
  font-family: var(--font-body);
  font-weight: 400;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.song-title {
  margin-bottom: 0.35rem;
  font-family: var(--font-display);
  font-weight: 500;
  color: var(--text-primary);
  font-size: 1.4rem;
  line-height: 1.2;
}

.song-artist {
  margin-bottom: 1rem;
  font-size: 1rem;
  font-weight: 500;
  color: var(--text-secondary);
}

.song-description {
  flex: 1;
  margin-bottom: 1.25rem;
  color: var(--text-secondary);
  font-size: var(--type-body);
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
  font-size: var(--type-caption);
  font-weight: 400;
  font-family: var(--font-body);
  letter-spacing: 0.04em;
}

.song-version i {
  color: var(--color-primary);
}

</style>
