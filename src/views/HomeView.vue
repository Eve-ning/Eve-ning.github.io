<template>
  <div>
    <BaseImageComp title="Good Evening."/>
    <div class="container py-5">
      <!-- Welcome Header -->
      <div class="row mb-5">
        <div class="col-12 text-center">
          <h1 class="display-4 fw-bold text-primary mb-3">o wo)n~</h1>
          <p class="lead text-secondary">Thanks for visiting!</p>
        </div>
      </div>

      <!-- Main Content Section -->
      <div class="row g-4 mb-5">
        <!-- About Me Card -->
        <div class="col-12 col-lg-6">
          <div class="card h-100 shadow-sm border-0 rounded-3">
            <div class="card-body p-4">
              <h2 class="card-title mb-4 d-flex align-items-center">
                I'm Evening
              </h2>
              <div class="card-text">
                <div class="mb-3 p-3 bg-light rounded-3">
                  <p class="mb-2">
                    <i class="bi bi-music-note-beamed text-primary me-2"></i>
                    You may have heard of me from
                    <a class="text-decoration-none fw-semibold" href="https://osu.ppy.sh/" target="_blank">
                      osu!mania
                    </a>
                    as a decorated mapper there!
                  </p>
                </div>

                <div class="mb-3 p-3 bg-gradient rounded-3" style="background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);">
                  <p class="mb-0">
                    <i class="bi bi-stars text-warning me-2"></i>
                    I'm a <span class="fw-bold text-secondary">Full-Stack Software Engineer</span>!
                  </p>
                </div>

                <div class="mb-4 p-3 bg-light rounded-3">
                  <p class="mb-0">
                    <i class="bi bi-palette text-success me-2"></i>
                    I also enjoy designing & photography on the side :D
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Events/News Card -->
        <div class="col-12 col-lg-6">
          <div class="card h-100 shadow-sm border-0 rounded-3">
            <div class="card-body p-4">
              <h2 class="card-title mb-4 d-flex align-items-center">
                📰 Latest Updates
              </h2>
              <HomeTopicsComp/>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import {defineComponent} from "vue";
import HomeTopicsComp from "@/components/Home/HomeEventsComp.vue";
import BaseImageComp from "@/components/BaseImageComp.vue";

export default defineComponent({
  components: {
    BaseImageComp,
    HomeTopicsComp,
  },
});
</script>
