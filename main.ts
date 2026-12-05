// one-emoji-market — entry for the make.fun bounty
// "One Emoji for the Market Today".
// Blood and melting faces already flood this field. After a -17% day
// the market does not need another drop of blood — it needs an
// ambulance. One emoji, no words. Writes it to /output/entry.txt
// (or $ENTRY_OUTPUT when set, for local testing).
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "🚑";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const dir = out.slice(0, out.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
writeFileSync(out, entry, "utf8");
