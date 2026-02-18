<template>
  <div :style="{ width: `${width}px` }">
    <div class="d-flex justify-content-between">
      <div class="small fst-italic text-end">{{ ix }}</div>
      <div class="fw-bold fst-italic text-end text-primary">{{ keys }}K</div>
    </div>
    <p v-for="tag in tagTitles" :key="tag" class="tag btn btn-secondary">{{ tag }}</p>
    <canvas
        ref="pattern"
        :data-keys="keys"
        :data-lines="lines"
        :height="canvasHeight"
        :width="width"
        class="p-3 rounded-3 border bg-light mt-auto"
    ></canvas>
  </div>
</template>

<script lang="ts">
import {defineComponent, PropType} from "vue";
import {PatternContent} from "@/types/vsrg.patternContent";
import {PATTERN_META} from "@/data/vsrg.pattern";

// Drawing constants
const CANVAS_HEIGHT_RATIO = 1.5;
const CANVAS_DISPLAY_HEIGHT_RATIO = 0.9;
const COLUMN_THICKNESS = 0.92;
const ROW_THICKNESS = 0.6;
const LONG_NOTE_THICKNESS = 0.7;
const MIN_NOTE_HEIGHT = 20;
const COLUMN_SEPARATOR_LINE_WIDTH = 0.5;
const COLUMN_SEPARATOR_OPACITY = 0.8;

// Color constants
const COLORS = {
  GRID_BACKGROUND_EVEN: '#7f7f7f',
  GRID_BACKGROUND_ODD: '#a7a7a7',
  GRID_LINE: '#828282',
  COLUMN_SEPARATOR: '#9a9a9a',
  NOTE_STROKE: '#222',
  NOTE_DEFAULT: '#BBB',
  NOTE_RED: '#ff4444',
  NOTE_GREEN: '#5eff5e',
  NOTE_BLUE: '#5fa9ff',
  NOTE_EMPTY: 'rgba(255,255,255,0)',
} as const;

type NoteType = ' ' | 'o' | 'R' | 'G' | 'B' | 'X' | '^' | '|';

export default defineComponent({
  name: "VSRGPatternCanvasComp",
  props: {
    width: {
      type: Number,
      default: 300,
    },
    pattern: {
      type: Object as PropType<PatternContent>,
      required: true,
    },
    ix: Number,
  },
  computed: {
    canvasHeight(): number {
      return this.width * CANVAS_HEIGHT_RATIO;
    },
    keys(): number {
      return this.pattern.keys;
    },
    lines(): number {
      return this.pattern.lines;
    },
    patternTags(): Array<string> {
      return this.pattern.tags;
    },
    tagTitles(): Array<string> {
      return this.patternTags.map(tag => PATTERN_META[tag].title);
    }
  },
  mounted() {
    this.drawPattern();
  },
  methods: {
    drawPattern(): void {
      const canvas = this.$refs.pattern as HTMLCanvasElement;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const rows = this.pattern.data;
      this.renderPattern(ctx, canvas, rows);
    },


    renderPattern(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, rows: string[]): void {
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height * CANVAS_DISPLAY_HEIGHT_RATIO;
      const colWidth = canvasWidth / this.keys;
      const rowHeight = canvasHeight / rows.length;

      // Set initial styles
      ctx.fillStyle = COLORS.NOTE_DEFAULT;
      ctx.strokeStyle = COLORS.NOTE_STROKE;

      // Draw column separators first (so they appear behind everything else)
      this.drawColumnSeparators(ctx, canvasHeight, colWidth);

      rows.forEach((row, rowIndex) => {
        this.drawGridLine(ctx, canvasWidth, rowHeight, rowIndex, rows.length);
        this.drawRow(ctx, row, rowIndex, colWidth, rowHeight);
      });
    },

    drawColumnSeparators(
        ctx: CanvasRenderingContext2D,
        canvasHeight: number,
        colWidth: number
    ): void {
      ctx.lineWidth = COLUMN_SEPARATOR_LINE_WIDTH;
      ctx.strokeStyle = COLORS.COLUMN_SEPARATOR;
      ctx.globalAlpha = COLUMN_SEPARATOR_OPACITY;

      // Draw vertical lines between columns
      for (let i = 1; i < this.keys; i++) {
        const x = i * colWidth;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvasHeight);
        ctx.stroke();
      }

      ctx.globalAlpha = 1.0; // Reset alpha for other drawings
    },

    drawGridLine(
        ctx: CanvasRenderingContext2D,
        canvasWidth: number,
        rowHeight: number,
        rowIndex: number,
        totalRows: number
    ): void {
      if (!this.lines || (totalRows - rowIndex - 1) % this.lines === 0) {
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.strokeStyle = COLORS.GRID_LINE;
        const y = (rowIndex + 1) * rowHeight;
        ctx.moveTo(0, y);
        ctx.lineTo(canvasWidth, y);
        ctx.stroke();
      }
    },

    drawRow(
        ctx: CanvasRenderingContext2D,
        row: string,
        rowIndex: number,
        colWidth: number,
        rowHeight: number
    ): void {
      Array.from(row).forEach((col, colIndex) => {
        ctx.lineWidth = 1;
        ctx.fillStyle = colIndex % 2 === 0
            ? COLORS.GRID_BACKGROUND_EVEN
            : COLORS.GRID_BACKGROUND_ODD;

        if (col !== " ") {
          this.drawNote(ctx, col as NoteType, rowIndex, colIndex, colWidth, rowHeight);
        }
      });
    },

    drawNote(
        ctx: CanvasRenderingContext2D,
        noteType: NoteType,
        rowIndex: number,
        colIndex: number,
        colWidth: number,
        rowHeight: number
    ): void {
      ctx.beginPath();
      ctx.strokeStyle = COLORS.NOTE_STROKE;

      // Draw long note body
      if (noteType === "|" || noteType === "^") {
        this.drawLongNoteBody(ctx, rowIndex, colIndex, colWidth, rowHeight);
      }

      // Draw note head
      if (this.isNoteHead(noteType)) {
        this.drawNoteHead(ctx, noteType, rowIndex, colIndex, colWidth, rowHeight);
      }
    },

    drawLongNoteBody(
        ctx: CanvasRenderingContext2D,
        rowIndex: number,
        colIndex: number,
        colWidth: number,
        rowHeight: number
    ): void {
      const xOffset = colWidth * (1 - COLUMN_THICKNESS) / 2 + colWidth * (1 - LONG_NOTE_THICKNESS) / 2;
      const x = colIndex * colWidth + xOffset;
      const y = rowIndex * rowHeight;
      const width = colWidth * COLUMN_THICKNESS * LONG_NOTE_THICKNESS;
      const height = rowHeight;

      ctx.fillRect(x, y, width, height);

      // Draw long note borders
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + height);
      ctx.moveTo(x + width, y);
      ctx.lineTo(x + width, y + height);
      ctx.stroke();
    },

    drawNoteHead(
        ctx: CanvasRenderingContext2D,
        noteType: NoteType,
        rowIndex: number,
        colIndex: number,
        colWidth: number,
        rowHeight: number
    ): void {
      const x = colIndex * colWidth + colWidth * (1 - COLUMN_THICKNESS) / 2;
      const y = (rowIndex + 1) * rowHeight;
      const width = colWidth * COLUMN_THICKNESS;
      const height = Math.min(-rowHeight * ROW_THICKNESS, -MIN_NOTE_HEIGHT);

      // Apply color based on note type
      const {fillStyle, strokeStyle} = this.getNoteColors(noteType);
      ctx.fillStyle = fillStyle;
      ctx.strokeStyle = strokeStyle;

      ctx.fillRect(x, y, width, height);
      ctx.strokeRect(x, y, width, height);
    },

    isNoteHead(noteType: NoteType): boolean {
      return ["o", "R", "G", "B", "X", "^"].includes(noteType);
    },

    getNoteColors(noteType: NoteType): { fillStyle: string; strokeStyle: string } {
      switch (noteType) {
        case "R":
          return {fillStyle: COLORS.NOTE_RED, strokeStyle: COLORS.NOTE_STROKE};
        case "G":
          return {fillStyle: COLORS.NOTE_GREEN, strokeStyle: COLORS.NOTE_STROKE};
        case "B":
          return {fillStyle: COLORS.NOTE_BLUE, strokeStyle: COLORS.NOTE_STROKE};
        case "X":
          return {fillStyle: COLORS.NOTE_EMPTY, strokeStyle: COLORS.GRID_LINE};
        default:
          return {fillStyle: COLORS.GRID_BACKGROUND_ODD, strokeStyle: COLORS.NOTE_STROKE};
      }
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
  font-family: "Arial", serif;
  padding: 0 4px 0 4px;
  margin: 0 1px 3px 1px
}
</style>
