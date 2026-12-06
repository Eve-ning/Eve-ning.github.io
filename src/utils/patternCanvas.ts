import type {PatternContent} from "@/types/vsrg.pattern";

const DISPLAY_HEIGHT_RATIO = 0.9;
const REPEAT_GAP_RATIO = 0.18;
const COLUMN_THICKNESS = 0.92;
const ROW_THICKNESS = 0.6;
const LONG_NOTE_THICKNESS = 0.7;
const MIN_NOTE_HEIGHT = 20;
const COLUMN_SEPARATOR_LINE_WIDTH = 0.5;
const COLUMN_SEPARATOR_OPACITY = 0.8;

export const getPatternRepeatHeight = (canvasHeight: number): number =>
    canvasHeight * DISPLAY_HEIGHT_RATIO * (1 + REPEAT_GAP_RATIO);

interface PatternColors {
    gridBackgroundEven: string;
    gridBackgroundOdd: string;
    gridLine: string;
    columnSeparator: string;
    noteStroke: string;
    noteRed: string;
    noteGreen: string;
    noteBlue: string;
    primary: string;
}

const readPatternColors = (canvas: HTMLCanvasElement): PatternColors => {
    const styles = getComputedStyle(canvas);
    const read = (name: string) => {
        const color = styles.getPropertyValue(name).trim();
        if (!color) throw new Error(`Missing required CSS color token: ${name}`);
        return color;
    };

    return {
        gridBackgroundEven: read("--pattern-grid-even"),
        gridBackgroundOdd: read("--pattern-grid-odd"),
        gridLine: read("--pattern-grid-line"),
        columnSeparator: read("--pattern-column-line"),
        noteStroke: read("--pattern-note-stroke"),
        noteRed: read("--pattern-note-red"),
        noteGreen: read("--pattern-note-green"),
        noteBlue: read("--pattern-note-blue"),
        primary: read("--color-primary"),
    };
};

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
    const repeatHeight = scrolling ? getPatternRepeatHeight(canvas.height) : viewportHeight;
    const colors = readPatternColors(canvas);
    context.save();
    context.beginPath();
    context.rect(0, 0, canvasWidth, viewportHeight);
    context.clip();
    if (scrolling) {
        const tileOffset = scrollOffset % repeatHeight;
        drawPatternTile(context, pattern, canvasWidth, viewportHeight, tileOffset - repeatHeight, colors);
        drawPatternTile(context, pattern, canvasWidth, viewportHeight, tileOffset, colors);
    } else {
        drawPatternTile(context, pattern, canvasWidth, viewportHeight, 0, colors);
    }
    drawReceptor(context, canvasWidth, viewportHeight, colors);
    context.restore();
};

const drawPatternTile = (
    context: CanvasRenderingContext2D,
    pattern: PatternContent,
    canvasWidth: number,
    canvasHeight: number,
    tileOffset: number,
    colors: PatternColors,
): void => {
    const columnWidth = canvasWidth / pattern.keys;
    const rowHeight = canvasHeight / pattern.data.length;

    context.save();
    context.translate(0, tileOffset);
    context.strokeStyle = colors.noteStroke;
    drawColumnSeparators(context, canvasHeight, columnWidth, pattern.keys, colors);

    pattern.data.forEach((row, rowIndex) => {
        drawGridLine(context, canvasWidth, rowHeight, rowIndex, pattern.data.length, pattern.lines, colors);
        Array.from(row).forEach((note, columnIndex) => {
            context.lineWidth = 1;
            context.fillStyle = columnIndex % 2 === 0
                ? colors.gridBackgroundEven
                : colors.gridBackgroundOdd;

            if (note !== " ") {
                drawNote(context, note as NoteType, rowIndex, columnIndex, columnWidth, rowHeight, colors);
            }
        });
    });
    context.restore();
};

const drawReceptor = (
    context: CanvasRenderingContext2D,
    canvasWidth: number,
    viewportHeight: number,
    colors: PatternColors,
): void => {
    const y = viewportHeight - 2;
    context.save();
    context.strokeStyle = colors.primary;
    context.lineWidth = 1.5;
    context.lineCap = "round";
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
    colors: PatternColors,
): void => {
    context.lineWidth = COLUMN_SEPARATOR_LINE_WIDTH;
    context.strokeStyle = colors.columnSeparator;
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
    colors: PatternColors,
): void => {
    if (!lineInterval || (totalRows - rowIndex - 1) % lineInterval === 0) {
        context.lineWidth = 1;
        context.beginPath();
        context.strokeStyle = colors.gridLine;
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
    colors: PatternColors,
): void => {
    context.beginPath();
    context.strokeStyle = colors.noteStroke;

    if (noteType === "|" || noteType === "^") {
        drawLongNoteBody(context, rowIndex, columnIndex, columnWidth, rowHeight, colors);
    }

    if (NOTE_HEADS.has(noteType)) {
        drawNoteHead(context, noteType, rowIndex, columnIndex, columnWidth, rowHeight, colors);
    }
};

const drawLongNoteBody = (
    context: CanvasRenderingContext2D,
    rowIndex: number,
    columnIndex: number,
    columnWidth: number,
    rowHeight: number,
    colors: PatternColors,
): void => {
    const xOffset = columnWidth * (1 - COLUMN_THICKNESS) / 2
        + columnWidth * (1 - LONG_NOTE_THICKNESS) / 2;
    const x = columnIndex * columnWidth + xOffset;
    const y = rowIndex * rowHeight;
    const width = columnWidth * COLUMN_THICKNESS * LONG_NOTE_THICKNESS;

    context.fillRect(x, y, width, rowHeight);
    context.strokeStyle = colors.noteStroke;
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
    colors: PatternColors,
): void => {
    const x = columnIndex * columnWidth + columnWidth * (1 - COLUMN_THICKNESS) / 2;
    const y = (rowIndex + 1) * rowHeight;
    const width = columnWidth * COLUMN_THICKNESS;
    const height = Math.min(-rowHeight * ROW_THICKNESS, -MIN_NOTE_HEIGHT);
    const noteColors = getNoteColors(noteType, colors);

    context.fillStyle = noteColors.fillStyle;
    context.strokeStyle = noteColors.strokeStyle;
    context.fillRect(x, y, width, height);
    context.strokeRect(x, y, width, height);
};

const getNoteColors = (noteType: NoteType, colors: PatternColors): { fillStyle: string; strokeStyle: string } => {
    switch (noteType) {
        case "R":
            return {fillStyle: colors.noteRed, strokeStyle: colors.noteStroke};
        case "G":
            return {fillStyle: colors.noteGreen, strokeStyle: colors.noteStroke};
        case "B":
            return {fillStyle: colors.noteBlue, strokeStyle: colors.noteStroke};
        case "X":
            return {fillStyle: "rgba(255,255,255,0)", strokeStyle: colors.gridLine};
        default:
            return {fillStyle: colors.gridBackgroundOdd, strokeStyle: colors.noteStroke};
    }
};
