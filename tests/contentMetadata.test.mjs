import assert from "node:assert/strict";
import {test} from "node:test";
import {getBlogDate} from "../src/content/blogDate.mjs";
import {validateProjectMetadata} from "../src/content/projectMetadata.mjs";

test("blog dates prefer the filename and normalize YAML dates", () => {
    assert.equal(getBlogDate("2024-01-02-post", {date: "2020-03-04"}), "2024-01-02");
    assert.equal(getBlogDate("post", {date: new Date("2020-03-04T00:00:00Z")}), "2020-03-04");
    assert.equal(getBlogDate("post", {}), null);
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
