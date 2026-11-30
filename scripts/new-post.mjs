import {access, writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {execFile} from "node:child_process";
import {promisify} from "node:util";

const execFileAsync = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const title = process.argv.slice(2).join(" ").trim();

if (!title) {
    console.error('Usage: npm run new:post -- "Post title"');
    process.exit(1);
}

const now = new Date();
const date = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
].join("-");
const slug = title
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

if (!slug) {
    console.error("The title needs at least one letter or number to create a filename.");
    process.exit(1);
}

const filename = `${date}-${slug}.md`;
const destination = path.join(root, "public", "blog", filename);
try {
    await access(destination);
    console.error(`A post already exists at public/blog/${filename}.`);
    process.exit(1);
} catch (error) {
    if (error.code !== "ENOENT") throw error;
}

const content = [
    "---",
    `title: ${JSON.stringify(title)}`,
    'excerpt: ""',
    "tags: []",
    "---",
    "",
    "## Introduction",
    "",
    "Start writing here.",
    "",
].join("\n");

await writeFile(destination, content, {encoding: "utf8", flag: "wx"});
try {
    await execFileAsync(process.execPath, ["scripts/prepare-content.mjs"], {cwd: root});
} catch (error) {
    console.error(error.stderr || error.message);
    process.exitCode = 1;
}

console.log(`Created public/blog/${filename}`);
