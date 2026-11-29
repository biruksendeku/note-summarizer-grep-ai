import assert from "node:assert/strict";
import test from "node:test";

import { createPattern } from "../src/utils/createPattern.js";
import { createTerms } from "../src/utils/createTerms.js";
import { generateUniqueSuffix } from "../src/utils/uploads/generateUniqueSuffix.js";
import { fileFilter } from "../src/utils/uploads/fileFilter.js";

test("createTerms lowercases and removes stopwords", () => {
  assert.deepEqual(createTerms("The Cat runs"), ["cat", "runs"]);
});

test("createTerms removes whitespace-only terms", () => {
  assert.deepEqual(createTerms("  cat   dog  "), ["cat", "dog"]);
});

test("createPattern escapes regular-expression characters", () => {
  assert.equal(createPattern(["cat", "a+b", "file.txt"]), "cat|a\\+b|file\\.txt");
});

test("generateUniqueSuffix preserves the file extension", () => {
  const suffix = generateUniqueSuffix({
    fieldname: "file",
    originalname: "notes.TXT",
  });

  assert.match(suffix, /^file-\d+\.TXT$/);
});

test("fileFilter allows files with an extension", () => {
  fileFilter({}, { originalname: "notes.txt" }, (error, accepted) => {
    assert.equal(error, null);
    assert.equal(accepted, true);
  });
});

test("fileFilter rejects files without an extension", () => {
  fileFilter({}, { originalname: "notes" }, (error, accepted) => {
    assert.equal(error.statusCode, 400);
    assert.equal(error.message, "File must have an extension");
    assert.equal(accepted, undefined);
  });
});
