const test = require("node:test");
const assert = require("node:assert");
const { SECTIONS, ageOn, pickLang, sectionFromHash, cvPath, starsHtml } = require("../app.js");

test("ageOn", () => {
  assert.strictEqual(ageOn("2002-12-16", new Date(2026, 10, 19)), 23);
  assert.strictEqual(ageOn("2002-12-16", new Date(2026, 11, 15)), 23);
  assert.strictEqual(ageOn("2002-12-16", new Date(2026, 11, 16)), 24);
});

test("pickLang", () => {
  assert.strictEqual(pickLang(null, "it-IT"), "it");
  assert.strictEqual(pickLang(null, "en-US"), "en");
  assert.strictEqual(pickLang("en", "it-IT"), "en");
  assert.strictEqual(pickLang("xx", "de-DE"), "en");
  assert.strictEqual(pickLang(null, undefined), "it");
});

test("sectionFromHash", () => {
  assert.strictEqual(sectionFromHash("#percorso"), "percorso");
  assert.strictEqual(sectionFromHash(""), "home");
  assert.strictEqual(sectionFromHash("#nope"), "home");
  assert.strictEqual(sectionFromHash("#skills"), "competenze");
  assert.strictEqual(sectionFromHash("#education"), "istruzione");
  assert.strictEqual(sectionFromHash("#projects"), "istruzione");
  assert.strictEqual(sectionFromHash("#contacts"), "contatti");
  for (const s of SECTIONS) assert.strictEqual(sectionFromHash("#" + s), s);
});

test("cvPath", () => {
  assert.strictEqual(cvPath("it"), "docs/cv-it.pdf");
  assert.strictEqual(cvPath("en"), "docs/cv-en.pdf");
});

test("starsHtml", () => {
  const h = starsHtml(3);
  assert.strictEqual((h.match(/★/g) || []).length, 5);
  assert.strictEqual((h.match(/<i>(★*)<\/i>/) || [, ""])[1].length, 2);
  assert.ok(h.includes('aria-label="3/5"'));
  assert.ok(h.startsWith('<span class="st" role="img"'));
});

test("CAM covers every section once", () => {
  const { CAM } = require("../app.js");
  assert.deepStrictEqual(Object.keys(CAM).sort(), [...SECTIONS].sort());
  assert.strictEqual(new Set(Object.values(CAM).map(String)).size, SECTIONS.length);
});

test("byUse: solo dal 3 in su, prima quello che uso oggi, poi per stelle", () => {
  const { byUse } = require("../app.js");
  const list = [["A", 4, { uni: "x" }], ["B", 2, { lav: "x" }], ["C", 5], ["D", 3, { sup: "x", lav: "x" }]];
  assert.deepStrictEqual(byUse(list).map((s) => s[0]), ["C", "D", "A"]);
  assert.deepStrictEqual(byUse([["It"], ["En", "B2", { lav: "x" }]]).map((s) => s[0]), ["It", "En"]); // lingue: livello europeo, sempre visibili
  assert.strictEqual(list[0][0], "A"); // non modifica l'originale
});

test("inPeriod: voci di tutte le categorie usate in quel periodo, per stelle", () => {
  const { inPeriod } = require("../app.js");
  const skills = { a: [["A", 2, { sup: "x" }], ["B", 4, { uni: "x" }]], b: [["C", 5], ["D", 3, { sup: "y" }]], c: [["E", "B2", { sup: "z" }]] };
  assert.deepStrictEqual(inPeriod(skills, "sup").map((s) => s[0]), ["D", "A", "E"]);
  assert.deepStrictEqual(inPeriod(skills, "lav"), []);
});
