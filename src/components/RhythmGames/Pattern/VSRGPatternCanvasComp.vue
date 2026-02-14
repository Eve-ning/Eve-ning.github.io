<template>
  <div :style="'width:'+width+'px'">
    <div class="d-flex justify-content-between">
      <div class="small fst-italic text-end">{{ix}}</div>

      <div class="fw-bold fst-italic text-end text-primary">{{keys}}K</div>
    </div>
    <p v-for="tag in tagTitles" :key="tag" class="tag btn btn-secondary">{{tag}} </p>
    <canvas class="p-3 rounded-3 border bg-light mt-auto"
            ref="pattern"
            :width="width"
            :height="width * 3/2"
            :data-lines="lines"
            :data-keys="keys">{{ pattern }}
    </canvas>
  </div>
</template>

<script lang="ts">
import {defineComponent, PropType} from "vue";
import rgStore, {Pattern} from "@/store/vsrgs";

export default defineComponent({
  name: "VSRGPatternCanvasComp",
  props: {
    width: {
      type: Number,
      default: 300,
    },
    pattern: Object as PropType<Pattern>,
    ix: Number,
  },
  computed: {
    patternData(): string {
      return this.pattern!.data;
    },
    keys(): number {
      return this.pattern!.keys;
    },
    lines(): number {
      return this.pattern!.lines;
    },
    patternTags(): Array<string> {
      return this.pattern!.tags;
    },
    tagTitles(): Array<string> {
      return this.patternTags.map(a => rgStore.state.patternMetas[a].title);
    }
  },
  mounted() {
    let canvas = <HTMLCanvasElement>this.$refs.pattern;
    let ctx = canvas.getContext("2d");
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
    let data = canvas.innerHTML;
    // Not too sure why there's a need to slice 1 but ok

    let rowSplit = data.split(";").filter(a => a.trim().length !== 0).slice(1);
    let row_i = 0, col_i = 0;

    let width = canvas.width;
    let height = canvas.height * 0.9;
    let colWidth = width / this.keys;
    let rowWidth = height / rowSplit.length;
    let colThick = 0.92, rowThick = 0.6
    let lnThick = 0.7
    let linesDelay = this.lines;

    ctx!.fillStyle = '#BBB'
    ctx!.strokeStyle = '#222'

    for (let row of rowSplit) {
      col_i = 0;
      if (!linesDelay || (rowSplit.length - row_i - 1) % linesDelay === 0) {
        ctx!.lineWidth = 1;
        ctx!.beginPath();
        ctx!.strokeStyle = '#828282'
        ctx!.moveTo(0, (row_i + 1) * rowWidth)
        ctx!.lineTo(width, (row_i + 1) * rowWidth)
        ctx!.stroke();
      }
      for (let col of row) {
        ctx!.lineWidth = 1;
        ctx!.fillStyle = col_i % 2 === 0 ? '#7f7f7f' : '#a7a7a7'
        if (col !== " ") {
          ctx!.beginPath();
          ctx!.strokeStyle = '#222'
          // LN Body
          if (col === "|" || col === "^") {
            let args: [number, number, number, number]
            args = [
              col_i * colWidth + colWidth * (1 - colThick) / 2 + colWidth * (1 - lnThick) / 2,
              (row_i + 1) * rowWidth ,
              colWidth * colThick * lnThick,
              rowWidth
            ]
            ctx!.fillRect(...args);
            ctx!.moveTo(col_i * colWidth + colWidth * (1 - colThick) / 2 + colWidth * (1 - lnThick) / 2,
              (row_i + 1) * rowWidth);
            ctx!.lineTo(col_i * colWidth + colWidth * (1 - colThick) / 2 + colWidth * (1 - lnThick) / 2,
              (row_i + 1) * rowWidth + rowWidth)
            ctx!.moveTo(col_i * colWidth + colWidth * (1 - colThick) / 2 + colWidth * (1 - lnThick) / 2 + colWidth * colThick * lnThick,
              (row_i + 1) * rowWidth);
            ctx!.lineTo(col_i * colWidth + colWidth * (1 - colThick) / 2 + colWidth * (1 - lnThick) / 2 + colWidth * colThick * lnThick,
              (row_i + 1) * rowWidth + rowWidth)
            ctx!.stroke();
          }
          // Note
          if (col === "o" || col === "R" || col === "G" || col === "B" || col === "X" || col === "^") {
            let args: [number, number, number, number]
            args = [
              col_i * colWidth + colWidth * (1 - colThick) / 2 ,
              (row_i + 2) * rowWidth,
              colWidth * colThick,
              Math.min(-rowWidth * rowThick, -20)
            ]
            if (col === "R") {
              ctx!.fillStyle = '#ff4444'
            } else if (col === "G") {
              ctx!.fillStyle = '#5eff5e'
            } else if (col === "B") {
              ctx!.fillStyle = '#5fa9ff'
            } else if (col === "X") {
              ctx!.fillStyle = 'rgba(255,255,255,0)'
              ctx!.strokeStyle = '#828282'
            }
            ctx!.fillRect(...args)
            ctx!.strokeRect(...args);
          }
        }
        col_i++;
      }
      row_i++;
    }
  }
});
</script>

<style scoped>
canvas {
  width: 100%;
  height: auto;
}
.tag {
  font-family: "Arial",serif;
  padding: 0 4px 0 4px;
  margin: 0 1px 3px 1px
}
</style>
