// issue#59 索引与 skill 同步守卫:校验 skills.json ↔ skills/ 目录(整目录哈希/敏感文件/明文密钥),零依赖。
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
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

const idx = JSON.parse(readFileSync(join(root, "skills.json"), "utf8"));
if (!Array.isArray(idx.skills) || idx.skills.length === 0) bad("skills.json 缺 skills/为空");
for (const s of idx.skills ?? []) {
  if (!FLAT.test(s.name)) bad(`skill 名不合法: ${s.name}`);
  const dir = join(root, s.path ?? `skills/${s.name}`);
  if (!s.path?.startsWith("skills/") || !s.sha256) {
    bad(`${s.name}:缺 path(须 skills/ 前缀)或 sha256`);
    continue;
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
  else console.log(`ok   ${s.name}:哈希/安全面一致`);
}
console.log(fails ? `validate: ${fails} 处失败` : "validate: skills.json 与 skill 目录一致 ✓");
if (fails) process.exit(1);
