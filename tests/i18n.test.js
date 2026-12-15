const test = require("node:test");
const assert = require("node:assert");
const T = require("../i18n.js");

function sameShape(a, b, path) {
  if (Array.isArray(a)) {
    assert.ok(Array.isArray(b), path + " non è un array in en");
    assert.strictEqual(a.length, b.length, path + " lunghezza diversa");
    a.forEach((x, i) => sameShape(x, b[i], path + "[" + i + "]"));
  } else if (a && typeof a === "object") {
    for (const k of Object.keys(a)) {
      assert.ok(k in b, path + "." + k + " manca in en");
      sameShape(a[k], b[k], path + "." + k);
    }
  }
}

function strings(x, out = []) {
  if (typeof x === "string") out.push(x);
  else if (x && typeof x === "object") Object.values(x).forEach((v) => strings(v, out));
  return out;
}

const all = (lang) => Object.values(T[lang].skills).flat();
const stars = (name) => {
  const e = all("it").find((s) => s[0] === name);
  assert.ok(e, "voce mancante: " + name);
  return e[1];
};

test("same shape", () => {
  sameShape(T.it, T.en, "T");
  sameShape(T.en, T.it, "T");
  for (const tab of Object.keys(T.it.skills))
    T.it.skills[tab].forEach((s, i) => typeof s[1] === "number" && assert.strictEqual(s[1], T.en.skills[tab][i][1], tab + " " + s[0]));
});

test("no empty text", () => {
  for (const s of strings({ it: T.it, en: T.en, MEDIA: T.MEDIA })) assert.notStrictEqual(s.trim(), "");
});

test("stars from spec", () => {
  const want = { Go: 2, "C#": 2, CSS: 3, "C++": 2, Kafka: 3, Figma: 2, Markdown: 3, LaTeX: 2,
    "Cisco Packet Tracer": 2, "Vue 3 e Nuxt 3": 4, "Git (GitHub, GitLab)": 4 };
  for (const [n, s] of Object.entries(want)) assert.strictEqual(stars(n), s, n);
  assert.deepStrictEqual(T.it.skills.devops.map((s) => s[0]), ["Git (GitHub, GitLab)", "Jenkins", "SonarQube", "StackRox", "Docker Desktop", "OpenShift (Kubernetes)"]);
  assert.ok(T.it.skills.fw.some((s) => s[0] === "Kafka"));
  for (const n of ["GitHub", "GitLab", "ChatGPT"]) assert.ok(!all("it").some((s) => s[0] === n), n);
});

test("journey", () => {
  assert.strictEqual(T.it.journey.length, 7);
  assert.strictEqual(T.it.journey[1].title, "Il web e il diploma");
  for (const l of ["it", "en"]) assert.ok(JSON.stringify(T[l].journey[6]).includes("Poste Italiane"));
});

test("privacy", () => {
  const s = JSON.stringify({ it: T.it, en: T.en, MEDIA: T.MEDIA });
  assert.ok(!s.includes("Corriere"));
  assert.ok(!s.includes("studenti.uniroma1"));
  assert.ok(!/\bofferta\b|\boffer\b/i.test(s));
  for (const l of ["it", "en"]) {
    const rest = JSON.parse(JSON.stringify(T[l]));
    rest.journey.splice(3, 1);
    rest.skills.langs = rest.skills.langs.filter((x) => x[0] !== "C#");
    assert.ok(!JSON.stringify(rest).includes("Randstad"), l);
  }
});

test("projects", () => {
  for (const l of ["it", "en"])
    for (const p of [...T[l].projects.study, ...T[l].projects.style]) {
      assert.deepStrictEqual(Object.keys(p).sort(), ["id", "name", "text"]);
      assert.ok(T.MEDIA[p.id], "MEDIA manca " + p.id);
    }
});

test("lingue con scala europea, Linux in una riga", () => {
  for (const l of ["it", "en"]) {
    assert.ok(T[l].skills.spoken.every((s) => typeof s[1] !== "number"), l);
    assert.strictEqual(T[l].skills.os.filter((s) => s[0].startsWith("Linux")).length, 1, l);
  }
});

test("periodi delle competenze", () => {
  const { PERIODS } = require("../app.js");
  for (const l of ["it", "en"]) {
    assert.deepStrictEqual(Object.keys(T[l].ui.periods), PERIODS, l);
    for (const [n, , per = {}] of all(l)) assert.ok(Object.keys(per).every((p) => PERIODS.includes(p)), l + " " + n);
    for (const p of PERIODS) assert.ok(all(l).some((s) => s[2] && s[2][p]), l + " " + p + " vuoto");
  }
});
