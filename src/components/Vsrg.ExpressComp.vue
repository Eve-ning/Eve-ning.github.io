<template>
  <div>
    <HeroTextComp
        :taglines="[
        'Music will define Movement.',
        'We are the artists, performers & the performance.'
      ]"
        title="express"
    />

    <div class="container">
      <div class="row g-3 g-md-4">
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
  </div>
</template>
<script lang="ts" setup>
import {EXPRESS_SONGS} from "@/data/vsrg.express";
import HeroTextComp from "@/components/HeroTextComp.vue";

const songs = EXPRESS_SONGS;
</script>

<style scoped>
.song-preview-card {
  padding: 2rem;
  background: var(--bg-card);
  border-radius: 12px;
  border: 1px solid var(--border-color);
  border-bottom: 3px solid var(--color-primary);
  text-align: left;
  height: 100%;
}

.song-preview-right {
  text-align: right;
}

.song-preview-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-2px);
  box-shadow: var(--shadow-card);
}

.song-number {
  display: block;
  font-size: 1.5rem;
  color: var(--text-secondary);
  margin-bottom: 0.75rem;
}

.song-title {
  font-weight: 700;
  color: var(--text-primary);
}

.song-artist {
  font-size: 1.25rem;
  color: var(--text-secondary);
}

.song-version {
  font-size: 1rem;
  font-style: italic;
  color: var(--text-secondary);
  margin: 0;
}
</style>
