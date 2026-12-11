<template>
  <span aria-hidden="true" class="hero-sigil">
    <SiteEmblem :section="section" class="hero-sigil-emblem"/>
    <svg class="hero-spark" fill="none" viewBox="0 0 24 24">
      <path d="M12 1.5c0 7.1 3.4 10.5 10.5 10.5C15.4 12 12 15.4 12 22.5 12 15.4 8.6 12 1.5 12 8.6 12 12 8.6 12 1.5Z" fill="currentColor"/>
      <circle cx="12" cy="12" r="1.25" fill="var(--brand-ground)"/>
    </svg>
  </span>
</template>

<script lang="ts" setup>
import SiteEmblem from "@/components/SiteEmblem.vue";
import type {SiteSection} from "@/types/siteSection";

defineProps<{
  section: SiteSection;
}>();
</script>

<style scoped>
.hero-sigil {
  position: relative;
  display: grid;
  width: 52px;
  height: 52px;
  place-items: center;
  color: var(--brand-brass);
}

.hero-sigil-emblem {
  width: 46px;
  height: 46px;
  opacity: .9;
}

.hero-spark {
  position: absolute;
  top: -1px;
  right: -3px;
  width: 14px;
  height: 14px;
  filter: drop-shadow(0 0 4px rgb(201 169 110 / 35%));
}
</style>
