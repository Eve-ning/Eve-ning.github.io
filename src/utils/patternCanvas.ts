import type {PatternContent} from "@/types/vsrg.pattern";

const DISPLAY_HEIGHT_RATIO = 0.9;
const REPEAT_GAP_RATIO = 0.18;
const RECEPTOR_COLOR = "#0b8d92";
const COLUMN_THICKNESS = 0.92;
const ROW_THICKNESS = 0.6;
const LONG_NOTE_THICKNESS = 0.7;
const MIN_NOTE_HEIGHT = 20;
const COLUMN_SEPARATOR_LINE_WIDTH = 0.5;
const COLUMN_SEPARATOR_OPACITY = 0.8;

const COLORS = {
    GRID_BACKGROUND_EVEN: "#7f7f7f",
    GRID_BACKGROUND_ODD: "#a7a7a7",
    GRID_LINE: "#828282",
    COLUMN_SEPARATOR: "#9a9a9a",
    NOTE_STROKE: "#222",
    NOTE_RED: "#ff4444",
    NOTE_GREEN: "#5eff5e",
    NOTE_BLUE: "#5fa9ff",
    NOTE_EMPTY: "rgba(255,255,255,0)",
} as const;

type NoteType = " " | "o" | "R" | "G" | "B" | "X" | "^" | "|";

const NOTE_HEADS = new Set<NoteType>(["o", "R", "G", "B", "X", "^"]);

export const drawPattern = (
    canvas: HTMLCanvasElement,
    pattern: PatternContent,
    scrollOffset = 0,
    scrolling = false,
): void => {
    const context = canvas.getContext("2d");
    if (!context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    if (pattern.keys <= 0 || pattern.data.length === 0) return;

    const canvasWidth = canvas.width;
    const viewportHeight = canvas.height * DISPLAY_HEIGHT_RATIO;
    const repeatHeight = scrolling ? viewportHeight * (1 + REPEAT_GAP_RATIO) : viewportHeight;
    context.save();
    context.beginPath();
    context.rect(0, 0, canvasWidth, viewportHeight);
    context.clip();
    if (scrolling) {
        const tileOffset = scrollOffset % repeatHeight;
        drawPatternTile(context, pattern, canvasWidth, viewportHeight, tileOffset - repeatHeight);
        drawPatternTile(context, pattern, canvasWidth, viewportHeight, tileOffset);
    } else {
        drawPatternTile(context, pattern, canvasWidth, viewportHeight, 0);
    }
    drawReceptor(context, canvasWidth, viewportHeight);
    context.restore();
};

const drawPatternTile = (
    context: CanvasRenderingContext2D,
    pattern: PatternContent,
    canvasWidth: number,
    canvasHeight: number,
    tileOffset: number,
): void => {
    const columnWidth = canvasWidth / pattern.keys;
    const rowHeight = canvasHeight / pattern.data.length;

    context.save();
    context.translate(0, tileOffset);
    context.fillStyle = "#BBB";
    context.strokeStyle = COLORS.NOTE_STROKE;
    drawColumnSeparators(context, canvasHeight, columnWidth, pattern.keys);

    pattern.data.forEach((row, rowIndex) => {
        drawGridLine(context, canvasWidth, rowHeight, rowIndex, pattern.data.length, pattern.lines);
        Array.from(row).forEach((note, columnIndex) => {
            context.lineWidth = 1;
            context.fillStyle = columnIndex % 2 === 0
                ? COLORS.GRID_BACKGROUND_EVEN
                : COLORS.GRID_BACKGROUND_ODD;

            if (note !== " ") {
                drawNote(context, note as NoteType, rowIndex, columnIndex, columnWidth, rowHeight);
            }
        });
    });
    context.restore();
};

const drawReceptor = (
    context: CanvasRenderingContext2D,
    canvasWidth: number,
    viewportHeight: number,
): void => {
    const y = viewportHeight - 2;
    const accent = getComputedStyle(context.canvas).getPropertyValue("--color-primary").trim() || RECEPTOR_COLOR;
    context.save();
    context.strokeStyle = accent;
    context.lineWidth = 4;
    context.lineCap = "round";
    context.shadowColor = accent;
    context.shadowBlur = 7;
    context.beginPath();
    context.moveTo(2, y);
    context.lineTo(canvasWidth - 2, y);
    context.stroke();
    context.restore();
};

const drawColumnSeparators = (
    context: CanvasRenderingContext2D,
    canvasHeight: number,
    columnWidth: number,
    columnCount: number,
): void => {
    context.lineWidth = COLUMN_SEPARATOR_LINE_WIDTH;
    context.strokeStyle = COLORS.COLUMN_SEPARATOR;
    context.globalAlpha = COLUMN_SEPARATOR_OPACITY;

    for (let column = 1; column < columnCount; column++) {
        const x = column * columnWidth;
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, canvasHeight);
        context.stroke();
    }

    context.globalAlpha = 1;
};

const drawGridLine = (
    context: CanvasRenderingContext2D,
    canvasWidth: number,
    rowHeight: number,
    rowIndex: number,
    totalRows: number,
    lineInterval: number,
): void => {
    if (!lineInterval || (totalRows - rowIndex - 1) % lineInterval === 0) {
        context.lineWidth = 1;
        context.beginPath();
        context.strokeStyle = COLORS.GRID_LINE;
        const y = (rowIndex + 1) * rowHeight;
        context.moveTo(0, y);
        context.lineTo(canvasWidth, y);
        context.stroke();
    }
};

const drawNote = (
    context: CanvasRenderingContext2D,
    noteType: NoteType,
    rowIndex: number,
    columnIndex: number,
    columnWidth: number,
    rowHeight: number,
): void => {
    context.beginPath();
    context.strokeStyle = COLORS.NOTE_STROKE;

    if (noteType === "|" || noteType === "^") {
        drawLongNoteBody(context, rowIndex, columnIndex, columnWidth, rowHeight);
    }

    if (NOTE_HEADS.has(noteType)) {
        drawNoteHead(context, noteType, rowIndex, columnIndex, columnWidth, rowHeight);
    }
};

const drawLongNoteBody = (
    context: CanvasRenderingContext2D,
    rowIndex: number,
    columnIndex: number,
    columnWidth: number,
    rowHeight: number,
): void => {
    const xOffset = columnWidth * (1 - COLUMN_THICKNESS) / 2
        + columnWidth * (1 - LONG_NOTE_THICKNESS) / 2;
    const x = columnIndex * columnWidth + xOffset;
    const y = rowIndex * rowHeight;
    const width = columnWidth * COLUMN_THICKNESS * LONG_NOTE_THICKNESS;

    context.fillRect(x, y, width, rowHeight);
    context.moveTo(x, y);
    context.lineTo(x, y + rowHeight);
    context.moveTo(x + width, y);
    context.lineTo(x + width, y + rowHeight);
    context.stroke();
};

const drawNoteHead = (
    context: CanvasRenderingContext2D,
    noteType: NoteType,
    rowIndex: number,
    columnIndex: number,
    columnWidth: number,
    rowHeight: number,
): void => {
    const x = columnIndex * columnWidth + columnWidth * (1 - COLUMN_THICKNESS) / 2;
    const y = (rowIndex + 1) * rowHeight;
    const width = columnWidth * COLUMN_THICKNESS;
    const height = Math.min(-rowHeight * ROW_THICKNESS, -MIN_NOTE_HEIGHT);
    const colors = getNoteColors(noteType);

    context.fillStyle = colors.fillStyle;
    context.strokeStyle = colors.strokeStyle;
    context.fillRect(x, y, width, height);
    context.strokeRect(x, y, width, height);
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
