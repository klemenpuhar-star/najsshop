// NAJS Shop – IndexNow (v1, 9. 12. 2026)
// Bingu (in drugim iskalnikom z IndexNow) sporoči strani izdelkov, ki so se spremenile.
// Seznam naslovov pripravi orodja/izdelki.mjs v datoteko INDEXNOW_SEZNAM; zažene ga GitHub Action po objavi.
// Ključ je javen po namenu: datoteka <ključ>.txt v korenu najsshop.si dokazuje, da smo lastniki.
import fs from "node:fs";

const KLJUC = "17948ffe6121f1bffa8486480d56585a";
const HOST = "najsshop.si";
const f = process.env.INDEXNOW_SEZNAM;
const urls = f && fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : [];
if (!urls.length) { console.log("IndexNow: ni spremenjenih strani."); process.exit(0); }
const r = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KLJUC, keyLocation: `https://${HOST}/${KLJUC}.txt`, urlList: urls.slice(0, 10000) }),
});
console.log(`IndexNow: poslano ${urls.length} naslovov, odgovor ${r.status}`);
// 200/202 = sprejeto; napaka ne ustavi posodobitve strani
