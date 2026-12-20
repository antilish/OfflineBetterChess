// index.html + style.css + app.js -> tek-dosya.html (CSS/JS gömülü, harici dosya yok)
// Kullanım: node satranc/build-single.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dir = dirname(fileURLToPath(import.meta.url));
let html = readFileSync(join(dir, "index.html"), "utf8");
const css = readFileSync(join(dir, "style.css"), "utf8");
const js = readFileSync(join(dir, "app.js"), "utf8");

html = html.replace(/[ \t]*<link rel="stylesheet" href="style\.css">\r?\n?/, `<style>\n${css}\n</style>\n`);
html = html.replace(/[ \t]*<script src="app\.js"><\/script>/, `<script>\n${js}\n</script>`);

if (html.includes('href="style.css"') || html.includes('src="app.js"')) {
  throw new Error("Gömme başarısız: harici referans kaldı.");
}

writeFileSync(join(dir, "tek-dosya.html"), html);
console.log("tek-dosya.html yazıldı:", Buffer.byteLength(html), "bayt");
