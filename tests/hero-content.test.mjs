import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

test("portfolio content keeps every required editable field", async () => {
  const content = await readFile(new URL("../app/content.ts", import.meta.url), "utf8");

  for (const field of ["name", "role", "summary", "email"]) {
    assert.match(content, new RegExp(`\\b${field}:`));
  }
});
