<template>
  <div>
    <HeroImageComp title="Good Evening."/>

    <div class="container py-5">
      <!-- Hero/Intro Section - Full Width -->
      <div class="text-center mb-5 pb-4 border-bottom">
        <h1 class="display-3 fw-bold text-primary mb-3">
          o wo)n~
        </h1>
        <div class="row justify-content-center">
          <div class="col-12 col-md-8 col-lg-6">
            <div class="row">
              <div class="col-6 text-end">
                <p class="fs-5 fw-semibold text-dark mb-0">I'm Evening</p>
              </div>
              <div class="col-6">
                <ul class="list-unstyled fs-5 mb-0 text-start">
                  <li class="text-muted">
                    <a href="https://github.com/Eve-ning" target="_blank" class="ms-2 text-decoration-none">
                      <i class="bi bi-github"></i>
                    </a>
                    Full-Stack Software Engineer
                  </li>
                  <li class="text-muted">
                    <a href="https://osu.ppy.sh/users/2193881" target="_blank" class="ms-2 text-decoration-none">
                      <i class="bi bi-music-note-beamed"></i>
                    </a>
                    Decorated osu!mania mapper
                  </li>
                  <li class="text-muted">
                    <a href="https://www.pixiv.net/en/users/9885588" target="_blank" class="ms-2 text-decoration-none">
                      <i class="bi bi-palette-fill"></i>
                    </a>
                    2D/3D Artist
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="row g-4">
        <!-- Achievements & Links Column -->
        <div class="col-12 col-lg-7">
          <div class="card h-100 shadow-sm border-0 rounded-3">
            <div class="card-body p-4">
              <h2 class="card-title mb-4">
                <i class="bi bi-trophy text-warning me-2"></i>
                Achievements
              </h2>
              <AchievementFeedComp/>
            </div>
          </div>
        </div>
        <!-- News -->
        <div class="col-12 col-lg-5">
          <div class="card h-100 shadow-sm border-0 rounded-3">
            <div class="card-body p-4">
              <h2 class="card-title mb-4">
                <i class="bi bi-newspaper text-success me-2"></i>
                News
              </h2>
              <UpdateFeedComp/>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script lang="ts">
import {defineComponent} from "vue";
import HeroImageComp from "@/components/HeroImageComp.vue";
import AchievementFeedComp from "@/components/AchievementFeedComp.vue";
import UpdateFeedComp from "@/components/UpdateFeedComp.vue";

export default defineComponent({
  components: {
    HeroImageComp,
    UpdateFeedComp,
    AchievementFeedComp,
  },
});
</script>


