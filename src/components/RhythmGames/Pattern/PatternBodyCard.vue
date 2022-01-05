<template>
  <div class="card h-100 shadow-sm">
    <div class="card-header">{{ title }}</div>
    <div class="card-body d-flex flex-column">
      <p v-html="body" />
      <PatternBodyCardCanvas
        :pattern="patterns[0][2]"
        :lines="patterns[0][1]"
        :keys="patterns[0][0]"
      />
    </div>
  </div>
</template>

<script>
import PatternBodyCardCanvas from "@/components/RhythmGame/Pattern/PatternBodyCardCanvas";
export default {
  name: "PatternBodyCard",
  components: { PatternBodyCardCanvas },
  props: {
    title: String,
    body: String,
    patterns: Array,
  },
};
</script>
