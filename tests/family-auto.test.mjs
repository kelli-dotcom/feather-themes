#!/usr/bin/env node
// Family Auto test. Zero dependencies. Usage: node tests/family-auto.test.mjs
// Checks all 15 flagships in all 5 windows: 75 versions, each readable,
// late night always dark, family never switches.
import assert from "node:assert/strict";
import fs from "node:fs";
import { getFamilyVariant } from "../auto/family-auto.js";
import { contrastRatio } from "../src/engine.mjs";
const tokens = JSON.parse(fs.readFileSync(new URL("../themes/tokens.json", import.meta.url), "utf8")).themes;
const hours = { morning: 8, midday: 13, afternoon: 15, evening: 19, "late night": 23 };
let total = 0;
for (const [id, t] of Object.entries(tokens)) {
  const flagship = { id, label: t.label, tokens: t };
  for (const [win, h] of Object.entries(hours)) {
    total++;
    const v = getFamilyVariant(flagship, h);
    assert.equal(v.state, win, `${id} ${win} state`);
    assert.ok(v.id.startsWith(id + "-"), `${id} ${win} keeps its family`);
    assert.ok(contrastRatio(v.tokens.text, v.tokens.surfaceSolid) >= 4.5, `${id} ${win} text readable`);
    assert.ok(contrastRatio(v.tokens.muted, v.tokens.surfaceSolid) >= 4.5, `${id} ${win} muted readable`);
    if (win === "late night") assert.equal(v.mode, "dark", `${id} late night is dark`);
  }
}
console.log(`Family Auto test passed: ${total} versions, all readable, late night always dark.`);
