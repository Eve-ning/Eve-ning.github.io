<template>
  <div class="express-container">
    <!-- Hero Section -->
    <div class="express-hero">
      <h1 class="express-title">express</h1>
      <p class="express-tagline">Music will define Movement.</p>
      <p class="express-tagline">We are the artists, performers & the performance.</p>
    </div>

    <!-- Song Grid Preview -->
    <div class="songs-preview">
      <div
        v-for="(song, ix) of songs"
        :key="song.title"
        :class="['song-preview-card', { 'song-preview-right': ix % 2 === 0 }]"
      >
        <span class="song-number">{{ ix + 1 }}</span>
        <h2 class="song-title">{{ song.title }}</h2>
        <h3 class="song-artist">{{ song.artist }}</h3>
        <p class="song-version">{{ song.version }}</p>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { EXPRESS_SONGS } from "@/data/express";

export default defineComponent({
  name: "ExpressComp",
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
  padding: 4rem 2rem;
}

/* Hero Section */
.express-hero {
  text-align: center;
  margin-bottom: 4rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid #e5e5e5;
}

.express-title {
  font-size: clamp(3rem, 8vw, 5rem);
  font-weight: 700;
  color: #1d1d1f;
  margin-bottom: 2rem;
  letter-spacing: -0.02em;
}

.express-tagline {
  font-size: 1.125rem;
  font-style: italic;
  color: #6e6e73;
  margin: 0.75rem 0;
  line-height: 1.6;
}

/* Song Preview Grid */
.songs-preview {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  margin-bottom: 4rem;
}

.song-preview-card {
  padding: 2rem;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e5e5e5;
  border-bottom: 3px solid #0066cc;
  text-align: left;
}

.song-preview-right {
  text-align: right;
}

.song-preview-card:hover {
  border-color: #0066cc;
}

.song-number {
  display: block;
  font-size: 1.5rem;
  font-weight: 600;
  color: #86868b;
  margin-bottom: 0.75rem;
}

.song-title {
  font-size: 2rem;
  font-weight: 700;
  color: #1d1d1f;
  margin: 0 0 0.75rem 0;
  letter-spacing: -0.01em;
  line-height: 1.2;
}

.song-artist {
  font-size: 1.25rem;
  color: #6e6e73;
  margin: 0 0 0.5rem 0;
  font-weight: 500;
}

.song-version {
  font-size: 1rem;
  font-style: italic;
  color: #86868b;
  margin: 0;
}

</style>
