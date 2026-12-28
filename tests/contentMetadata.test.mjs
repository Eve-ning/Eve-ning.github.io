import assert from "node:assert/strict";
import {test} from "node:test";
import {getBlogDate} from "../src/content/blogDate.mjs";
import {getBlogMetadata} from "../src/content/blogMetadata.mjs";
import {parseFrontmatter} from "../src/content/frontmatter.mjs";
import {validateProjectMetadata} from "../src/content/projectMetadata.mjs";

test("blog dates prefer the filename and normalize YAML dates", () => {
    assert.equal(getBlogDate("2024-01-02-post", {date: "2020-03-04"}), "2024-01-02");
    assert.equal(getBlogDate("post", {date: new Date("2020-03-04T00:00:00Z")}), "2020-03-04");
    assert.equal(getBlogDate("post", {}), null);
});

test("frontmatter handles CRLF, missing data and invalid YAML", () => {
    assert.deepEqual(parseFrontmatter("---\r\ntitle: Test\r\n---\r\nBody"), {
        status: "ok", metadata: {title: "Test"}, content: "Body",
    });
    assert.equal(parseFrontmatter("Body").status, "missing");
    assert.equal(parseFrontmatter("---\ntitle: [\n---\nBody").status, "invalid");
    assert.equal(parseFrontmatter("---\n- entry\n---\nBody").status, "not-object");
});

test("blog metadata uses the same normalized fields for index and post", () => {
    assert.deepEqual(getBlogMetadata("2024-01-02-post", {
        title: " Test ", tags: ["Vue", 1], type: "project", link: "https://example.com",
    }), {
        id: "2024-01-02-post", title: "Test", date: "2024-01-02", excerpt: "",
        tags: ["Vue"], type: "project", link: "https://example.com",
    });
});

test("project metadata returns validated values", () => {
    const metadata = {disciplines: ["ML"], languages: ["Python"], technologyGroups: [{label: "Tools", items: ["Vue"]}]};
    assert.deepEqual(validateProjectMetadata(metadata, {allowProjectMetadata: true, requireComplete: true}), {
        errors: [], ...metadata,
    });
});

test("project metadata reports invalid, repeated, incomplete and disallowed values", () => {
    const invalid = validateProjectMetadata({
        disciplines: ["ML", "ML"],
        technologyGroups: [{label: "Tools", items: ["Vue", "Vue"]}, {label: "Tools", items: ["Vite"]}],
    }, {allowProjectMetadata: true, requireComplete: true});
    assert.equal(invalid.errors.length, 4);
    assert.equal(validateProjectMetadata({languages: []}, {allowProjectMetadata: true}).errors.length, 1);
    assert.equal(validateProjectMetadata({languages: ["Python"]}, {allowProjectMetadata: false}).errors.length, 1);
    assert.deepEqual(validateProjectMetadata({}, {allowProjectMetadata: true, requireComplete: true}).errors, []);
});
