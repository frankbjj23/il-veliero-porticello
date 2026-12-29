import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { Miniflare } from "miniflare";

// Use the same Workers runtime for the static export and the integration test.
export async function renderHome(origin = "https://ilvelieroporticello.com") {
  const root = new URL("../dist/server/", import.meta.url);
  const config = JSON.parse(await readFile(new URL("wrangler.json", root), "utf8"));
  const files = await readdir(root, { recursive: true });
  const modules = {};
  for (const file of files.filter((path) => path.endsWith(".js"))) {
    const path = file.replaceAll("\\", "/");
    modules[path] = { type: "esm", contents: await readFile(new URL(path, root), "utf8") };
  }
  const runtime = new Miniflare({
    workers: [{
      config: {
        name: "il-veliero",
        manifest: { mainModule: config.main, modulesRoot: fileURLToPath(root), modules },
        compatibilityDate: config.compatibility_date,
        compatibilityFlags: config.compatibility_flags,
      },
    }],
  });
  try {
    const response = await runtime.dispatchFetch(`${origin}/`, { headers: { accept: "text/html" } });
    const body = await response.text();
    if (!response.ok) {
      throw new Error(`Static render failed (${response.status}): ${body.slice(0, 300)}`);
    }
    return new Response(body, { status: response.status, headers: response.headers });
  } finally {
    await runtime.dispose();
  }
}
