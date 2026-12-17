// issue#59 索引与 skill 同步守卫:校验 skills.json ↔ skills/ 目录(整目录哈希/敏感文件/明文密钥),零依赖。
// issue#97 分类校验门:索引条目与 SKILL.md frontmatter 的 category 必填 + 词表外拒(与 sha256 同款 fail-closed 纪律)。
//   分类词表单一真源 = cospi 仓 packages/core/src/categories.ts 的 CATEGORY_IDS;本仓 categories.json 是镜像。
//   对账:发现上游检出(COSPI_REPO 或同级 ../cospi)时与真源逐项比对;--fetch 时拉真源 raw 比对(拉不到=FAIL)。漂移=FAIL。
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
let fails = 0;
const bad = (m) => {
  console.log(`FAIL ${m}`);
  fails++;
};
const FLAT = /^[a-z0-9][a-z0-9._-]{0,63}$/i;
const SENSITIVE = /(^|\/)(\.env$|.*\.(secret|pem)$|cospi\.db.*)/;
const INLINE_SECRET = /("(?:key|token|secret|apiKey|app_secret|webhook_secret)"\s*:\s*"(?!env:)[^"]{4,}")/;
const SECRET_TEXT = /\bgh[pousr]_[A-Za-z0-9]{20,}|\bsk-[A-Za-z0-9_-]{16,}|-----BEGIN [A-Z ]*PRIVATE KEY-----/;

// 与 cospi skillstore.dirHash 同口径:相对路径默认字节序排序后 hash。
const dirHash = (dir) => {
  const rels = [];
  const walk = (rel) => {
    for (const e of readdirSync(join(dir, rel), { withFileTypes: true })) {
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (e.isDirectory()) walk(r);
      else if (e.isFile()) rels.push(r);
    }
  };
  walk("");
  const h = createHash("sha256");
  for (const rel of rels.sort()) {
    h.update(rel);
    h.update("\0");
    h.update(readFileSync(join(dir, rel)));
    h.update("\0");
  }
  return h.digest("hex");
};

// issue#97 分类词表镜像与对账(见文件头)。
const CATEGORIES_URL = "https://raw.githubusercontent.com/cospi-agent/cospi/main/packages/core/src/categories.ts";
function extractCategoryIds(src) {
  const m = /^export const CATEGORY_IDS = (\[[^\]]*\])/m.exec(src);
  if (!m) return null;
  try {
    return JSON.parse(m[1]);
  } catch {
    return null;
  }
}
const mirror = JSON.parse(readFileSync(join(root, "categories.json"), "utf8")).categories;
if (!Array.isArray(mirror) || mirror.length === 0 || mirror.some((c) => typeof c !== "string")) {
  console.error('FAIL categories.json 镜像坏(须 {"categories": [非空字符串数组]})');
  process.exit(1);
}
const fetchRemote = process.argv.includes("--fetch");
async function reconcileCategories() {
  const check = (text, from) => {
    const canonical = extractCategoryIds(text);
    if (!canonical) {
      console.error(`FAIL 分类词表对账(${from}):真源 CATEGORY_IDS 提取失败(要求单行 export const CATEGORY_IDS = [...] 形)`);
      process.exit(1);
    }
    if (JSON.stringify(canonical) !== JSON.stringify(mirror)) {
      console.error(`FAIL 分类词表漂移(${from}):镜像 [${mirror}] ≠ 真源 [${canonical}](同步 categories.json 过校验门)`);
      process.exit(1);
    }
    console.log(`ok   分类词表与真源一致(${from})`);
  };
  const upstream = process.env.COSPI_REPO ? join(process.env.COSPI_REPO, "packages", "core", "src", "categories.ts") : join(root, "..", "cospi", "packages", "core", "src", "categories.ts");
  if (existsSync(upstream)) {
    check(readFileSync(upstream, "utf8"), upstream);
    return;
  }
  if (fetchRemote) {
    try {
      check(await (await fetch(CATEGORIES_URL)).text(), CATEGORIES_URL);
    } catch (e) {
      bad(`分类词表对账:真源拉取失败 ${e}`);
    }
  }
}
await reconcileCategories();
const CATEGORIES = new Set(mirror);

// SKILL.md frontmatter 的 category(首个 --- 块内 category: 行;frontmatter 仅 name/description/category 三键被机器对账)。
const fmCategory = (text) => {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!m) return undefined;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^category:\s*(\S+)\s*$/.exec(line);
    if (kv) return kv[1].replace(/^["']|["']$/g, "");
  }
  return undefined;
};

const idx = JSON.parse(readFileSync(join(root, "skills.json"), "utf8"));
if (!Array.isArray(idx.skills) || idx.skills.length === 0) bad("skills.json 缺 skills/为空");
for (const s of idx.skills ?? []) {
  if (!FLAT.test(s.name)) bad(`skill 名不合法: ${s.name}`);
  // issue#97 分类校验门:必填 + 词表外拒(报错点名补哪里)。
  if (!s.category) bad(`${s.name}:缺 category(必填;skills.json 条目与 SKILL.md frontmatter 都要,词表:${[...CATEGORIES].join("/")})`);
  else if (!CATEGORIES.has(s.category)) bad(`${s.name}:category 不在封闭词表: ${s.category}(词表:${[...CATEGORIES].join("/")})`);
  const dir = join(root, s.path ?? `skills/${s.name}`);
  if (!s.path?.startsWith("skills/") || !s.sha256) {
    bad(`${s.name}:缺 path(须 skills/ 前缀)或 sha256`);
    continue;
  }
  const skillMd = join(dir, "SKILL.md");
  if (!existsSync(skillMd)) bad(`${s.name}:缺 SKILL.md(frontmatter category 无法校验)`);
  else {
    const fm = fmCategory(readFileSync(skillMd, "utf8"));
    if (fm === undefined) bad(`${s.name}:SKILL.md frontmatter 缺 category`);
    else if (!CATEGORIES.has(fm)) bad(`${s.name}:frontmatter category 不在封闭词表: ${fm}`);
    else if (s.category && fm !== s.category) bad(`${s.name}:frontmatter category(${fm})与索引条目(${s.category})不一致`);
  }
  for (const f of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!f.isFile()) continue;
    const rel = `${s.path}/${f.name}`;
    if (SENSITIVE.test(rel)) bad(`${s.name}:敏感文件 ${rel}`);
    const text = readFileSync(join(dir, f.name), "utf8");
    if (SECRET_TEXT.test(text) || INLINE_SECRET.test(text)) bad(`${s.name}:明文密钥 ${rel}`);
    if (f.name.endsWith(".json") && /\.(sh|py|js|mjs|ts)$/.test(f.name)) bad(`${s.name}:脚本类文件不入 skill(${rel});只落盘指示,不执行`);
  }
  const got = dirHash(dir);
  if (got !== s.sha256) bad(`${s.name}:整目录 sha256 不匹配(索引 ${s.sha256.slice(0, 12)}… ≠ 实算 ${got.slice(0, 12)}…)`);
  else console.log(`ok   ${s.name}:哈希/安全面/分类一致`);
}
console.log(fails ? `validate: ${fails} 处失败` : "validate: skills.json 与 skill 目录一致 ✓");
if (fails) process.exit(1);
