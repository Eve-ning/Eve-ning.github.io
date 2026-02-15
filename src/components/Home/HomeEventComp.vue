<template>
  <div class="row">
    <div class="list-group">
      <a
          v-for="(event, ix) in events"
          :key="ix"
          :class="{ active: ix === 0 }"
          :href="event.href"
          aria-current="true"
          class="list-group-item list-group-item-action btn btn-primary"
          type="button"
      >
        <span>{{ event.title }}</span>
        <span v-if="event.href !== '#'"> >>> </span>
        <b class="badge mx-3 bg-secondary">{{ event.date }}</b>
      </a>
    </div>
  </div>
</template>

<script lang="ts">
import {defineComponent, PropType} from "vue";

export default defineComponent({
  name: "HomeEventComp",
  props: {
    events: Array as PropType<Array<{ href: string; title: string }>>,
  },
});
</script>

<style scoped></style>
