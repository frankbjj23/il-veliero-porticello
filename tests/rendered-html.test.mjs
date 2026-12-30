import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";
import { promisify } from "node:util";
import { renderHome } from "../scripts/render-home.mjs";

const execFileAsync = promisify(execFile);
const projectRoot = new URL("../", import.meta.url);

test("server-renders the completed Il Veliero site", async () => {
  const response = await renderHome();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");

  const html = await response.text();
  assert.match(
    html,
    /<title>Il Veliero Porticello \| Bar, panineria e cocktail sul mare<\/title>/i,
  );
  assert.match(html, /Il mare,/);
  assert.match(html, /Il nostro menu/);
  assert.match(html, /Scrivi una recensione su Google/);
  assert.match(html, /href="tel:\+393276204411"/);
  assert.match(html, /Frank Smith III, web developer del New Jersey/);
  assert.match(
    html,
    /href="https:\/\/franksmithlll\.com\/"/,
  );
  assert.match(html, /src="\/terrace-hero\.jpg"/);
  assert.match(html, /src="\/il-veliero-qr-v2\.png"/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /http-equiv="Content-Security-Policy"/i);
  assert.match(html, /"@type":"BarOrPub"/);
  assert.match(html, /Via Francesco Zizzo, 41/);
  assert.match(
    html,
    /name="google-site-verification" content="-UIvYsLhHlD7jd9KyLcBDToGOufzDD-ieMM0np-AHdU"/,
  );
  assert.doesNotMatch(html, /codex-preview|Building your site|Starter Project/i);
});

test.before(async () => {
  await execFileAsync(
    process.execPath,
    ["scripts/export-github-pages.mjs"],
    { cwd: projectRoot },
  );
});

test("GitHub Pages export uses custom-domain root asset paths", async () => {
  const [html, cname, assetFiles] = await Promise.all([
    readFile(new URL("../pages-dist/index.html", import.meta.url), "utf8"),
    readFile(new URL("../pages-dist/CNAME", import.meta.url), "utf8"),
    readdir(new URL("../pages-dist/_next/static/css", import.meta.url)),
  ]);

  assert.equal(cname.trim(), "ilvelieroporticello.com");
  const cssPath = html.match(/href="\/_next\/static\/css\/([^"]+\.css)"/)?.[1];
  assert.ok(cssPath && assetFiles.includes(cssPath));
  assert.match(html, /src="\/terrace-hero\.jpg"/);
  assert.match(html, /src="\/il-veliero-qr-v2\.png"/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /http-equiv="Content-Security-Policy"/i);
  assert.match(html, /"@type":"BarOrPub"/);
  assert.match(
    html,
    /name="google-site-verification" content="-UIvYsLhHlD7jd9KyLcBDToGOufzDD-ieMM0np-AHdU"/,
  );
  assert.doesNotMatch(html, /\/il-veliero-porticello\//);

  const robots = await readFile(new URL("../pages-dist/robots.txt", import.meta.url), "utf8");
  assert.match(robots, /Sitemap: https:\/\/ilvelieroporticello\.com\/sitemap\.xml/);

  const sitemap = await readFile(new URL("../pages-dist/sitemap.xml", import.meta.url), "utf8");
  assert.match(sitemap, /<loc>https:\/\/ilvelieroporticello\.com\/<\/loc>/);
});

test("Pages includes the Il Veliero browser and home screen icons", async () => {
  const root = new URL("../pages-dist/", import.meta.url);
  const html = await readFile(new URL("index.html", root), "utf8");
  const links = html.match(/<link\b[^>]+>/g) ?? [];
  for (const [file, rel, sizes] of [
    ["favicon.ico", "icon", "16x16 32x32 48x48"],
    ["favicon.png", "icon", "96x96"],
    ["il-veliero.svg", "icon", "any"],
    ["apple-touch-icon.png", "apple-touch-icon", "180x180"],
  ]) {
    assert.ok(links.some((link) =>
      link.includes(`rel="${rel}"`) && link.includes(`href="/${file}"`) && link.includes(`sizes="${sizes}"`)
    ), file);
    const bytes = await readFile(new URL(file, root));
    assert.ok(bytes.length > 0);
  }
});

test("guests can find Google reviews and the full menu without JavaScript", async () => {
  const html = await readFile(new URL("../pages-dist/index.html", import.meta.url), "utf8");
  const placeId = "ChIJJ6wKfAjjGRMReaFJXp_FxX8";
  const reviewStart = html.indexOf('id="recensione"');
  assert.ok(reviewStart > 0 && reviewStart < html.indexOf('id="menu"'));
  assert.ok(html.slice(0, reviewStart).includes('href="#recensione"'));
  assert.ok(html.includes("query_place_id=" + placeId));
  assert.ok(html.includes("https://search.google.com/local/writereview?placeid=" + placeId));
  assert.match(html, /Leggi le recensioni Google/);
  assert.doesNotMatch(html, /[0-5][,.]\d\s*\/\s*5|class="score"/);
  assert.equal((html.match(/★★★★★/g) ?? []).length, 2);
  assert.equal((html.match(/<blockquote /g) ?? []).length, 2);
  assert.match(html, /Mattia/);
  assert.match(html, /Rishi Kotadia/);
  assert.doesNotMatch(html, /aggregateRating|<script(?! type="application\/ld\+json")/i);
  assert.equal((html.match(/class="menuItem"/g) ?? []).length, 52);
  assert.equal((html.match(/loading="lazy"/g) ?? []).length, 5);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.includes(target), "Missing section " + target);
  }
});


test("broken links lead to a noindex page with a route back to the menu", async () => {
  const html = await readFile(new URL("../pages-dist/404.html", import.meta.url), "utf8");
  assert.match(html, /content="noindex"/);
  assert.ok(html.includes('href="/#menu"'));
  assert.doesNotMatch(html, /class="menuItem"/);
});
