<template>
  <div class="row mt-5">
    <div class="col-2">
      <PatternBodyFilter
        @updateKey="key = $event"
        @updateComplexity="complexity = $event"
      />
    </div>
    <div class="col-9">
      <div class="row g-1">
        <div
          class="col-sm-4 col-lg-3"
          v-for="patternCategory in filterCatByKey(
            filterCatByComplexity(patternCategories, complexity),
            key
          )"
          :key="patternCategory.title + patternCategory.complexity"
        >
          <PatternBodyCard
            :title="patternCategory.title"
            :patterns="patternCategory.patterns"
            :body="patternCategory.body"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import _ from "lodash";
import jsonPrimary from "@/assets/RhythmGame/Pattern/primary.json";
import PatternBodyCard from "@/components/RhythmGame/Pattern/PatternBodyCard";
import PatternBodyFilter from "@/components/RhythmGame/Pattern/PatternBodyFilter";
import { includes } from "lodash/collection";

export default {
  name: "PatternBody",
  components: {
    PatternBodyFilter,
    PatternBodyCard,
  },
  data() {
    return {
      patternCategories: jsonPrimary,
      key: [4],
      complexity: [0, 1, 2],
    };
  },
  methods: {
    filterCatByKey(patternCats, key) {
      let patternCatClones = [];
      patternCats.forEach(function (patternCat) {
        // Clone the object so that it doesn't affect original
        let patternCatClone = JSON.parse(JSON.stringify(patternCat));

        // Filter out the patterns that match the key using Lodash
        patternCatClone["patterns"] = _.filter(
          patternCat["patterns"],
          function (p) {
            return includes(key, p[0]);
          }
        );
        // Only push categories that have > 0 pattern length
        if (patternCatClone["patterns"].length > 0)
          patternCatClones.push(patternCatClone);
      });
      return patternCatClones;
    },
    filterCatByComplexity(patternCats, complexity) {
      return _.filter(patternCats, function (p) {
        return includes(complexity, p.complexity);
      });
    },
  },
  props: ["data", "name"],
};
</script>
