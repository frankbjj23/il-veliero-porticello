import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { renderHome } from "./render-home.mjs";

const customDomain =
  process.env.PAGES_CUSTOM_DOMAIN ?? "ilvelieroporticello.com";
const siteOrigin = `https://${customDomain}`;
const sitePrefix = "";
const outputDirectory = new URL("../pages-dist/", import.meta.url);

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
await cp(new URL("../public/", import.meta.url), outputDirectory, { recursive: true });
await cp(
  new URL("../dist/client/_next/static/css/", import.meta.url),
  new URL("_next/static/css/", outputDirectory),
  { recursive: true },
);

let html = await (await renderHome(siteOrigin)).text();

html = html
  .replace(
    /<script\b([^>]*)>[\s\S]*?<\/script>/gi,
    (script, attributes) =>
      /type=["']application\/ld\+json["']/i.test(attributes) ? script : "",
  )
  .replace(/<link\b[^>]*\brel=["']modulepreload["'][^>]*>/gi, "")
  .replace(
    /https?:\/\/localhost(?::\d+)?\//g,
    `${siteOrigin}${sitePrefix}/`,
  )
  .replace(/\b(href|src)="\/(?!\/)/g, `$1="${sitePrefix}/`);

await Promise.all([
  writeFile(new URL("index.html", outputDirectory), html, "utf8"),
  writeFile(new URL("404.html", outputDirectory), `<!doctype html>
<html lang="it">
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <link rel="icon" href="/favicon.ico">
  <link rel="icon" type="image/svg+xml" href="/il-veliero.svg" sizes="any">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <title>Pagina non trovata | Il Veliero Porticello</title>
  <style>
    body { background: #031d36; color: white; font: 18px/1.6 Arial, sans-serif; padding: 10vh 7vw; }
    h1 { font: 3rem Georgia, serif; }
    a { color: #f5c928; padding-block: 12px; display: inline-block; margin-right: 24px; }
  </style>
  <main>
    <img src="/favicon.svg" width="56" height="56" alt="">
    <p>Il Veliero · Porticello</p>
    <h1>Pagina non trovata</h1>
    <a href="/">Torna al sito</a>
    <a href="/#menu">Apri il menu</a>
    <a href="/#contatti">Contatti</a>
  </main>
</html>`, "utf8"),
  writeFile(new URL("CNAME", outputDirectory), `${customDomain}\n`, "utf8"),
  writeFile(new URL(".nojekyll", outputDirectory), "", "utf8"),
]);

console.log(`GitHub Pages export ready at ${siteOrigin}/`);
