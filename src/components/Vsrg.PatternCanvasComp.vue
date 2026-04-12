<template>
  <div :style="{ width: `${width}px` }">
    <div class="d-flex justify-content-between">
      <div class="small fst-italic text-end">{{ ix }}</div>
      <div class="fw-bold fst-italic text-end text-primary">{{ keys }}K</div>
    </div>
    <p v-for="tag in tagTitles" :key="tag" class="tag btn btn-secondary">{{ tag }}</p>
    <canvas
        ref="canvasElement"
        :data-keys="keys"
        :data-lines="lines"
        :height="canvasHeight"
        :width="width"
        class="p-3 rounded-3 border bg-light mt-auto"
    ></canvas>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { PropType } from "vue";
import {PATTERN_META} from "@/data/vsrg.pattern";
import {PatternContent} from "@/types/vsrg.pattern";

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

// Props
const props = defineProps({
  width: {
    type: Number,
    default: 300,
  },
  pattern: {
    type: Object as PropType<PatternContent>,
    required: true,
  },
  ix: Number,
});

// Template references
const canvasElement = ref<HTMLCanvasElement>();

// Computed properties
const canvasHeight = computed(() => props.width * CANVAS_HEIGHT_RATIO);
const keys = computed(() => props.pattern.keys);
const lines = computed(() => props.pattern.lines);
const patternTags = computed(() => props.pattern.tags);
const tagTitles = computed(() => patternTags.value.map(tag => PATTERN_META[tag].title));

// Methods
const drawPattern = () => {
  const canvas = canvasElement.value;
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const rows = props.pattern.data;
  renderPattern(ctx, canvas, rows);
};

const renderPattern = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, rows: string[]) => {
  const canvasWidth = canvas.width;
  const canvasHeight = canvas.height * CANVAS_DISPLAY_HEIGHT_RATIO;
  const colWidth = canvasWidth / keys.value;
  const rowHeight = canvasHeight / rows.length;

  // Set initial styles
  ctx.fillStyle = COLORS.NOTE_DEFAULT;
  ctx.strokeStyle = COLORS.NOTE_STROKE;

  // Draw column separators first (so they appear behind everything else)
  drawColumnSeparators(ctx, canvasHeight, colWidth);

  rows.forEach((row, rowIndex) => {
    drawGridLine(ctx, canvasWidth, rowHeight, rowIndex, rows.length);
    drawRow(ctx, row, rowIndex, colWidth, rowHeight);
  });
};

const drawColumnSeparators = (
    ctx: CanvasRenderingContext2D,
    canvasHeight: number,
    colWidth: number
) => {
  ctx.lineWidth = COLUMN_SEPARATOR_LINE_WIDTH;
  ctx.strokeStyle = COLORS.COLUMN_SEPARATOR;
  ctx.globalAlpha = COLUMN_SEPARATOR_OPACITY;

  // Draw vertical lines between columns
  for (let i = 1; i < keys.value; i++) {
    const x = i * colWidth;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvasHeight);
    ctx.stroke();
  }

  ctx.globalAlpha = 1.0; // Reset alpha for other drawings
};

const drawGridLine = (
    ctx: CanvasRenderingContext2D,
    canvasWidth: number,
    rowHeight: number,
    rowIndex: number,
    totalRows: number
) => {
  if (!lines.value || (totalRows - rowIndex - 1) % lines.value === 0) {
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.strokeStyle = COLORS.GRID_LINE;
    const y = (rowIndex + 1) * rowHeight;
    ctx.moveTo(0, y);
    ctx.lineTo(canvasWidth, y);
    ctx.stroke();
  }
};

const drawRow = (
    ctx: CanvasRenderingContext2D,
    row: string,
    rowIndex: number,
    colWidth: number,
    rowHeight: number
) => {
  Array.from(row).forEach((col, colIndex) => {
    ctx.lineWidth = 1;
    ctx.fillStyle = colIndex % 2 === 0
        ? COLORS.GRID_BACKGROUND_EVEN
        : COLORS.GRID_BACKGROUND_ODD;

    if (col !== " ") {
      drawNote(ctx, col as NoteType, rowIndex, colIndex, colWidth, rowHeight);
    }
  });
};

const drawNote = (
    ctx: CanvasRenderingContext2D,
    noteType: NoteType,
    rowIndex: number,
    colIndex: number,
    colWidth: number,
    rowHeight: number
) => {
  ctx.beginPath();
  ctx.strokeStyle = COLORS.NOTE_STROKE;

  // Draw long note body
  if (noteType === "|" || noteType === "^") {
    drawLongNoteBody(ctx, rowIndex, colIndex, colWidth, rowHeight);
  }

  // Draw note head
  if (isNoteHead(noteType)) {
    drawNoteHead(ctx, noteType, rowIndex, colIndex, colWidth, rowHeight);
  }
};

const drawLongNoteBody = (
    ctx: CanvasRenderingContext2D,
    rowIndex: number,
    colIndex: number,
    colWidth: number,
    rowHeight: number
) => {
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
};

const drawNoteHead = (
    ctx: CanvasRenderingContext2D,
    noteType: NoteType,
    rowIndex: number,
    colIndex: number,
    colWidth: number,
    rowHeight: number
) => {
  const x = colIndex * colWidth + colWidth * (1 - COLUMN_THICKNESS) / 2;
  const y = (rowIndex + 1) * rowHeight;
  const width = colWidth * COLUMN_THICKNESS;
  const height = Math.min(-rowHeight * ROW_THICKNESS, -MIN_NOTE_HEIGHT);

  // Apply color based on note type
  const {fillStyle, strokeStyle} = getNoteColors(noteType);
  ctx.fillStyle = fillStyle;
  ctx.strokeStyle = strokeStyle;

  ctx.fillRect(x, y, width, height);
  ctx.strokeRect(x, y, width, height);
};

const isNoteHead = (noteType: NoteType): boolean => {
  return ["o", "R", "G", "B", "X", "^"].includes(noteType);
};

const getNoteColors = (noteType: NoteType): { fillStyle: string; strokeStyle: string } => {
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
};

// Lifecycle
onMounted(() => {
  drawPattern();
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
