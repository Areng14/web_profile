import { createHash } from "node:crypto";
import type postgres from "postgres";
import { seedProjectRecords, seedSkillRecords } from "../seed";

// One-time update that brings the December 2026 text rewrite, and the BrowserQuiz page,
// into a database that was seeded with the old text.

const MARKER = "rewrite:2026-12";
const BROWSERQUIZ_ID = "20";

// Fingerprints of the old text. A row whose text doesn't match was edited in the admin
// panel since, so it's left alone.
const OLD_TEXT: {
  skills: Record<string, string>;
  projects: Record<string, { description: string; writeup?: string }>;
} = {
  skills: {
    python: "ad49b9afe894",
    javascript: "6abfef916a40",
    java: "fd3e537eff8f",
    go: "a2e200cf0c86",
    cpp: "9ccae44b9d74",
    swift: "51edd58809da",
    csharp: "362c9dc8650d",
    electron: "9bafadaa0d38",
    nodejs: "03f63991f7b7",
    nextjs: "2da6be485b62",
    unity: "0a4ff22ce261",
    docker: "0ba7d8d5710a",
    adobe: "dee1e44caca0",
  },
  projects: {
    "9": { description: "7d749672d48b", writeup: "1a9bbdfb7744" }, // BeePEE
    "16": { description: "dbc2a9fda02a", writeup: "7519a2e15791" }, // SmartLung
    "18": { description: "cb5cce3399be", writeup: "473d6d70dfe3" }, // Water Monitor
    "11": { description: "b14d3bae24e0", writeup: "c61395ed30c1" }, // BeeBOT
    "12": { description: "057a3edc69f2", writeup: "931b08b60a9b" }, // AlgebraLoop
    "19": { description: "7324b4ebaa3b", writeup: "eaba635c0f7d" }, // Traffic Sim
    "13": { description: "916dc074cd6d", writeup: "ac923d84b872" }, // Railway Signalling Sim
    "14": { description: "add5cb8c9bf3", writeup: "a91de6f49ed5" }, // Tower Defense
    "10": { description: "86a79d00b8ef", writeup: "2fe2f7250b96" }, // Bank App
    "1": { description: "1ed7da63ae55" }, // BPE
    "2": { description: "1dc10ea1490a" }, // TR
    "3": { description: "632427be6ac0" }, // Blank
    "4": { description: "d62b7f3f2a1c" }, // SCR ATO
    "5": { description: "92c5b7e1e002" }, // Graph IMG
    "6": { description: "c955a3d06219" }, // Website
    "7": { description: "a882b5a146d9" }, // Yapper
    "8": { description: "dc4e55c18512" }, // MC SERVER
    "15": { description: "41b916c22928" }, // Music Visualizer
    "17": { description: "ba114a213844" }, // Chaos Encryptor
  },
};
// The placeholder BrowserQuiz draft that an earlier preview build may have added
const OLD_BROWSERQUIZ_DRAFT = "21188d554b3b";

const fingerprint = (text: string) =>
  createHash("sha256").update(text.replace(/\s+/g, " ").trim()).digest("hex").slice(0, 12);

export async function applyRewrite(sql: postgres.Sql, log: (msg: string) => void) {
  const [done] = await sql`SELECT 1 FROM admin_settings WHERE key = ${MARKER}`;
  if (done) return;

  // Preview builds share the live database, so only a production build may change it
  if (process.env.VERCEL && process.env.VERCEL_ENV !== "production") {
    log(`Text rewrite: waiting for a production build (this one is ${process.env.VERCEL_ENV ?? "unknown"})`);
    return;
  }

  const kept: string[] = [];
  await sql.begin(async (tx) => {
    for (const skill of seedSkillRecords()) {
      const [row] = await tx`SELECT description FROM skills WHERE id = ${skill.id}`;
      if (!row || row.description === skill.description) continue;
      if (fingerprint(row.description) !== OLD_TEXT.skills[skill.id]) {
        kept.push(skill.name);
        continue;
      }
      await tx`UPDATE skills SET description = ${skill.description}, updated_at = now() WHERE id = ${skill.id}`;
    }

    for (const project of seedProjectRecords()) {
      const old = OLD_TEXT.projects[project.id];
      const [row] = await tx`SELECT description, writeup FROM projects WHERE id = ${project.id}`;
      if (!old || !row) continue;
      if (row.description !== project.description) {
        if (fingerprint(row.description) === old.description) {
          await tx`UPDATE projects SET description = ${project.description}, updated_at = now() WHERE id = ${project.id}`;
        } else kept.push(`${project.name} card`);
      }
      if (old.writeup && row.writeup !== project.writeup) {
        if (fingerprint(row.writeup) === old.writeup) {
          await tx`UPDATE projects SET writeup = ${project.writeup}, updated_at = now() WHERE id = ${project.id}`;
        } else kept.push(`${project.name} page`);
      }
    }

    // BrowserQuiz goes first: new, or in place of the untouched placeholder draft
    const bq = seedProjectRecords().find((p) => p.id === BROWSERQUIZ_ID);
    if (bq) {
      const [row] = await tx`SELECT id, writeup, draft FROM projects WHERE id = ${bq.id} OR slug = ${bq.slug}`;
      if (row && row.draft && fingerprint(row.writeup) === OLD_BROWSERQUIZ_DRAFT) {
        await tx`DELETE FROM projects WHERE id = ${row.id}`;
      }
      if (!row || (row.draft && fingerprint(row.writeup) === OLD_BROWSERQUIZ_DRAFT)) {
        await tx`
          INSERT INTO projects (id, slug, name, kind, platform, description, repo, play_url, has_users,
            prototype, graveyard, cause_of_death, skill_ids, stack, writeup, images, position)
          VALUES (${bq.id}, ${bq.slug}, ${bq.name}, ${bq.kind}, ${bq.platform}, ${bq.description}, ${bq.repo},
            ${bq.playUrl}, ${bq.hasUsers}, ${bq.prototype}, ${bq.graveyard}, ${bq.causeOfDeath},
            ${tx.array(bq.skillIds)}, ${tx.array(bq.stack)}, ${bq.writeup},
            ${tx.json(bq.images as unknown as postgres.JSONValue)},
            (SELECT coalesce(min(position), 1) - 1 FROM projects))`;
      } else if (row.draft || row.writeup !== bq.writeup) {
        kept.push("BrowserQuiz");
      }
    }

    await tx`INSERT INTO admin_settings (key, value) VALUES (${MARKER}, now()::text) ON CONFLICT (key) DO NOTHING`;
  });
  log(kept.length ? `Text rewrite: done, but left these as edited in the panel: ${kept.join(", ")}` : "Text rewrite: done");
}
