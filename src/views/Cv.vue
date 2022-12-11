<template>
  <div class="container p-3">
    <div class="row">
      <div class="col-12"><p class="text-secondary">curriculum vitae</p></div>
      <div class="col-sm-12 col-md-4">
        <h1><span class="text-primary">John</span> Chang</h1>
        <p>
          <a class="p-1 bi-github" href="https://github.com/Eve-ning"/>
          <a class="p-1 bi-linkedin" href="https://www.linkedin.com/in/john-chang-239b62170/"/>
          <a class="p-1 bi-envelope text-decoration-none"
             href="mailto:dev_evening@hotmail.com"> dev_evening@hotmail.com</a>
        </p>
      </div>
      <div class="col-sm-12 col-md-8"><h1 class="text-sm-end text-start">Undergraduate in Info. Eng. & Media @ NTU</h1>
        <h3 class="text-sm-end text-start text-danger">GPA 4.6</h3>
      </div>
    </div>
    <div class="row py-4 ps-4 border-2 border-start">
      <div class="col-12">
        <h3 class="text-primary">Pursuing Data Science R&D as Passion & Career</h3>
        <h4 class="text-secondary">Creative Digital Media as a Hobby</h4>

      </div>
    </div>


    <div class="row p-3">
      <div class="col-lg-9 col-12 border-end">
        <h2 class="bi-code-square">Programming</h2>
        <div class="row m-2">
          <div v-for="(skillSmalls, skillBig) in skills.programming" class="col-4 col-lg-3">
            <p class="fw-bold pt-2 border-bottom border-3">{{ skillBig }}</p>
            <div class="row p-1">
              <div v-for="skillSmall in skillSmalls" class="col badge p-2 m-1 bg-primary" style="font-size: 13px">
                {{ skillSmall }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-lg-3 col-12">
        <h2 class="bi-brush">Others</h2>
        <div class="row m-2">
          <div v-for="(skillSmalls, skillBig) in skills.other" class="col-12">
            <p class="fw-bold pt-2 border-bottom border-3">{{ skillBig }}</p>
            <div class="row p-1">
              <div v-for="(skillSmall, a) in skillSmalls" class="col badge p-2 m-1 bg-primary" style="font-size: 13px">
                {{ a }} {{ skillSmall === "" ? "" : `: ` + skillSmall }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="row border-bottom pb-3 mb-3">
      <div class="col-6">
        <div class="row">
          <div class="col">
            <h1 class="bi-award">Certifications</h1>
          </div>
        </div>
        <div v-for="cert in certs" class="list-group">
          <a class="list-group-item text-primary fw-bold bi-code"
             :href="cert.url">{{ cert.name }}</a>
        </div>
      </div>
      <div class="col-6">
        <div class="row">
          <div class="col">
            <h1 class="bi-card-checklist">Achievements</h1>
          </div>
        </div>

        <div v-for="achievement in achievements" class="list-group">
          <a class="list-group-item text-primary fw-bold"
             :href="achievement.url">{{ achievement.name }}</a>
        </div>
      </div>
    </div>

    <div class="row border-bottom mb-3">
      <div class="col">
        <h1 class="bi-gear">Experience</h1>
      </div>
    </div>

    <div class="row">
      <div class="col-12 col-md-6 mb-2" v-for="(exp, ix) in experiences">
        <div class="card">
          <div class="card-body row">
            <div class="col">
              <!--              <p class="bi-text-paragraph text-secondary fst-italic">{{ ix + 1 }}</p>-->
              <!-- Place & Time -->
              <p>
                <span v-for="badge in exp.badges" class="badge bg-primary me-1">{{ badge }}</span>
              </p>
              <!-- Title & Clickable Collapse -->
              <p class="h4">
                <a class="text-primary fw-bold text-decoration-underline"
                   data-bs-toggle="collapse"
                   :href="`#expCollapse${ix}`"
                   role="button"
                   aria-expanded="false"
                   :aria-controls="`expCollapse${ix}`"
                ><span class="text-body ps-2">{{ exp.title }}</span></a>
              </p>
              <!-- Place & Time -->
              <p class="text-secondary">
                <span class="bi-geo-alt-fill"></span> {{ exp.place }}
                <span class="bi-clock-history"></span> {{ exp.time }}
              </p>
              <!-- Summary -->
              <p>
                <span class="bi-question-square-fill text-secondary"></span>
                <span class="fw-bold text-secondary ps-2">{{ exp.summary }}</span>
              </p>
              <div class="row collapse" :id="`expCollapse${ix}`">
                <div class="col-12">
                  <p v-if="exp.link">
                    <a :href="exp.link"
                       class="link text-decoration-none fw-bold bi-link">Link To Project</a>
                  </p>
                </div>
                <div class="row">
                  <div class="col">
                    <p style="white-space: pre-line" v-html="trim(exp.desc)"/>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import ScrollParallax from 'vue3-parallax/src/components/ScrollParallax.vue';
import BaseImage from "@/components/BaseImage.vue";
// @ts-ignore
import skills from "@/views/Cv/skills.js"
// @ts-ignore
import experiences from "@/views/Cv/experiences.js"
// @ts-ignore
import certs from "@/views/Cv/certs.js"
// @ts-ignore
import achievements from "@/views/Cv/achievements.js"
import {defineComponent} from "vue";

const r = RegExp("\n");
export default defineComponent({
  name: "Release",
  components: {BaseImage, ScrollParallax},
  data() {
    return {
      experiences: experiences,
      certs: certs,
      skills: skills,
      achievements: achievements
    }
  },
  methods: {
    trim: function (s: string) {
      return s.trim().replaceAll(/(\S)\n/g, '$1</br>')
    }
  }
});
</script>

<style scoped>
</style>
