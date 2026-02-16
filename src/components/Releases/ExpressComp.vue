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

    <!-- Detailed Song List -->
    <div class="songs-detailed">
      <div v-for="(song, ix) of songs" :key="`detail-${song.title}`" class="song-detail-card">
        <div class="song-detail-header">
          <span class="detail-number">{{ ix + 1 }}.</span>
          <span class="detail-meta">{{ song.artist }} - {{ song.title }}</span>
        </div>
        <div class="song-stage">
          {{ song.stage }}
        </div>
        <div class="song-description">
          {{ song.desc }}
        </div>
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

/* Detailed Song List */
.songs-detailed {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.song-detail-card {
  padding: 2rem;
  background: #fafafa;
  border-radius: 12px;
  border: 1px solid #e5e5e5;
}

.song-detail-card:hover {
  background: #fff;
}

.song-detail-header {
  padding-bottom: 1rem;
  border-bottom: 2px solid #e5e5e5;
  margin-bottom: 1rem;
}

.detail-number {
  font-size: 3rem;
  font-weight: 700;
  color: #1d1d1f;
  font-family: 'Times New Roman', serif;
  margin-right: 0.5rem;
  letter-spacing: -0.02em;
}

.detail-meta {
  font-size: 1.75rem;
  font-weight: 600;
  color: #1d1d1f;
  font-family: 'Times New Roman', serif;
  letter-spacing: -0.01em;
}

.song-stage {
  font-size: 1.875rem;
  font-family: 'Times New Roman', serif;
  color: #6e6e73;
  font-weight: 600;
  padding-left: 2rem;
  margin-bottom: 1rem;
}

.song-description {
  padding-left: 2rem;
  border-left: 3px solid #0066cc;
  margin-left: 1rem;
  font-size: 1rem;
  line-height: 1.7;
  color: #6e6e73;
}

/* Responsive Design */
@media (max-width: 992px) {
  .express-container {
    padding: 3rem 1.5rem;
  }

  .songs-preview {
    gap: 1.5rem;
  }

  .express-hero {
    margin-bottom: 3rem;
  }
}

@media (max-width: 768px) {
  .express-container {
    padding: 2rem 1rem;
  }

  .songs-preview {
    grid-template-columns: 1fr;
    gap: 1.25rem;
    margin-bottom: 3rem;
  }

  .song-preview-card {
    padding: 1.5rem;
    text-align: left;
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

  .song-detail-card {
    padding: 1.5rem;
  }

  .detail-number {
    font-size: 2rem;
  }

  .detail-meta {
    font-size: 1.25rem;
  }

  .song-stage {
    font-size: 1.5rem;
    padding-left: 1rem;
  }

  .song-description {
    padding-left: 1rem;
    margin-left: 0.5rem;
    font-size: 0.9375rem;
  }
}
</style>
