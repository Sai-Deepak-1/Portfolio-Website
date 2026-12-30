import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";

// Pin reviewed Markdown content. Never execute remote installers or replace local edits.
const skills = {
  "ui-review": "8490172333b7578d7f9b672e349afe3263bea6d32dc2225b899d031b98244e39",
  "dark-mode-polish": "4230e1ed21f5cf0fabf132f450cdec481d931584b341729587dfacc89e936e3b",
  "micro-interactions": "351464255b0ed89f40f638f4990b27450ad1e16968c2519a1490fb4088731658",
  "typography-system": "9b68afb222670baec10d9ca11cdf93043f78c27f774d1b0ea496dce82cda6063",
};

for (const [name, hash] of Object.entries(skills)) {
  const dir = new URL(`../.agents/skills/${name}/`, import.meta.url);
  const file = new URL("SKILL.md", dir);
  const existing = await readFile(file).catch(error => {
    if (error.code !== "ENOENT") throw error;
  });
  let content = existing;
  if (!content) {
    const response = await fetch(`https://nyxui.com/skills/${name}/SKILL.md`);
    if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
    content = Buffer.from(await response.arrayBuffer());
  }
  if (createHash("sha256").update(content).digest("hex") !== hash) {
    throw new Error(`Review changed content for ${name} before updating its hash.`);
  }
  if (!existing) {
    await mkdir(dir, { recursive: true });
    await writeFile(file, content, { flag: "wx" });
  }
  console.log(`${existing ? "Verified" : "Installed"} ${name}`);
}
