import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the unified player-facing Sköpunarverk homepage", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Sköpunarverk｜让世界被书写，也被亲历<\/title>/i);
  assert.match(html, /让世界被书写/);
  assert.match(html, /也被亲历/);
  assert.match(html, /青岚/);
  assert.match(html, /TheWorldBook/);
  assert.match(html, /Sevara/);
  assert.match(html, /下载 Windows 启动器/);
  assert.match(html, /href="https:\/\/mmo\.hemifuture\.cn\/qinglan\/download\/Voxim_0\.1\.2_x64-setup\.exe"/i);
  assert.match(html, /href="https:\/\/account\.hemifuture\.cn\/auth"/i);
  assert.match(html, /981599415/);
  assert.match(html, /复制群号/);
  assert.match(html, /orbit-node node-book/);
  assert.match(html, /orbit-node node-sevara/);
  assert.match(html, /orbit-node node-qinglan/);
  assert.match(html, /QINGLAN LIVE/);
  assert.doesNotMatch(html, /qm\.qq\.com/i);
  assert.match(html, /\/media\/qinglan-beacon-night\.webp/);
  assert.match(html, /\/media\/qinglan-water-lotus\.webp/);
  assert.match(html, /\/media\/qinglan-dusk-pavilion\.webp/);
  assert.match(html, /\/media\/qinglan-garden-seasons\.webp/);
  assert.match(html, /property="og:image" content="http:\/\/localhost:3000\/og-skopunarverk\.png"/i);
  assert.match(html, /class="site-skip-link" href="#top"/i);
  assert.doesNotMatch(html, /href="\/worldbook\/"[^>]*target="_blank"/i);
  assert.doesNotMatch(html, /href="\/sevara\/"[^>]*target="_blank"/i);

  // Must not contain /v2 version switcher or legacy Genesis/R&D jargon
  assert.doesNotMatch(html, /href="\/v2"|体素叙事版|返回原版/i);
  assert.doesNotMatch(html, /Genesis Initiative|>GENESIS</i);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
  assert.doesNotMatch(
    html,
    /协议\s*49|Protocol\s*49|全面工程融合尚未开始|机制示例\s*·\s*设计目标|E1[–-]E3|水体\s*v4|目录\s*v6|UI\s*v0\.5|20261130-qinglan-r4|L0[–-]L5|91\s*号材料|ε\s*=\s*0\.9|Elixir|Rust\s*NIF|QUIC|FastCDC|Ed25519|Tauri|NSIS|Nanite|Lumen|VSM|UE\s*5\.8|服务端权威|零和审计|ex_mmo_cluster/i,
  );
});

test("removes the legacy /v2 route", async () => {
  const response = await render("/v2");
  assert.equal(response.status, 404);
});

test("keeps curated media assets present and within budget", async () => {
  const mediaFiles = [
    "../public/media/qinglan-beacon-night.webp",
    "../public/media/qinglan-water-lotus.webp",
    "../public/media/qinglan-dusk-pavilion.webp",
    "../public/media/qinglan-garden-seasons.webp",
    "../public/og-skopunarverk.png",
  ];

  for (const relativePath of mediaFiles) {
    const fileUrl = new URL(relativePath, import.meta.url);
    await access(fileUrl);
    const bytes = (await readFile(fileUrl)).byteLength;
    if (relativePath.endsWith(".webp")) {
      assert.ok(bytes <= 250 * 1024, `${relativePath} exceeds 250 KB (${bytes} bytes)`);
    }
  }
});

test("keeps the design system and shared component contracts explicit", async () => {
  const [
    page,
    layout,
    css,
    theme,
    siteConfig,
    siteHeader,
    downloadSection,
    actionLink,
    sectionHeading,
    packageJson,
  ] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/styles/theme.css", import.meta.url), "utf8"),
    readFile(new URL("../app/lib/site.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/components/site/SiteHeader.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/site/DownloadSection.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/ui/ActionLink.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/ui/SectionHeading.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /DownloadSection/);
  assert.match(layout, /lang="zh-CN"/);
  assert.match(layout, /new URL\("\/og-skopunarverk\.png", metadataBase\)/);
  assert.match(css, /@import "tailwindcss"/);
  assert.match(css, /@import "\.\/styles\/theme\.css"/);
  assert.match(theme, /@theme inline/);
  assert.doesNotMatch(theme, /data-visual="voxel"/);
  assert.match(siteConfig, /from "@skopunarverk\/brand"/);
  assert.match(siteConfig, /launcherRelease/);
  assert.match(packageJson, /"@skopunarverk\/brand": "workspace:\*"/);
  assert.match(packageJson, /"@skopunarverk\/ui": "workspace:\*"/);
  assert.match(layout, /import "@skopunarverk\/ui\/styles\.css"/);
  assert.match(siteHeader, /SiteHeader/);
  assert.doesNotMatch(siteHeader, /VersionSwitcher/);
  assert.match(downloadSection, /DownloadSection/);
  assert.match(actionLink, /ActionLink/);
  assert.match(sectionHeading, /SectionHeading/);
  assert.match(packageJson, /"name": "@skopunarverk\/landing"/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});

test("keeps every shared React component in its own file", async () => {
  const sharedComponents = [
    ["ActionLink", "../app/components/ui/ActionLink.tsx"],
    ["CopyTextButton", "../app/components/ui/CopyTextButton.tsx"],
    ["Eyebrow", "../app/components/ui/Eyebrow.tsx"],
    ["MetricStrip", "../app/components/ui/MetricStrip.tsx"],
    ["PageContainer", "../app/components/ui/PageContainer.tsx"],
    ["SectionHeading", "../app/components/ui/SectionHeading.tsx"],
    ["StatusBadge", "../app/components/ui/StatusBadge.tsx"],
    ["BrandLockup", "../app/components/site/BrandLockup.tsx"],
    ["DownloadSection", "../app/components/site/DownloadSection.tsx"],
    ["NavigationLinks", "../app/components/site/NavigationLinks.tsx"],
    ["SiteFooter", "../app/components/site/SiteFooter.tsx"],
    ["SiteHeader", "../app/components/site/SiteHeader.tsx"],
  ];

  for (const [componentName, relativePath] of sharedComponents) {
    const source = await readFile(new URL(relativePath, import.meta.url), "utf8");
    assert.match(source, new RegExp(`export function ${componentName}\\b`));
    assert.equal(
      source.match(/^export function /gm)?.length,
      1,
      `${relativePath} must define exactly one public component`,
    );
  }
});

test("keeps the Cloudflare Worker production contract explicit", async () => {
  const [wranglerSource, workerSource, workerTypes] = await Promise.all([
    readFile(new URL("../wrangler.jsonc", import.meta.url), "utf8"),
    readFile(new URL("../worker/index.ts", import.meta.url), "utf8"),
    readFile(new URL("../worker-configuration.d.ts", import.meta.url), "utf8"),
  ]);
  const wrangler = JSON.parse(wranglerSource);

  assert.equal(wrangler.name, "skopunarverk");
  assert.equal(wrangler.workers_dev, false);
  assert.equal(wrangler.preview_urls, false);
  assert.deepEqual(wrangler.routes, [{ pattern: "skopunarverk.com", custom_domain: true }]);
  assert.equal(wrangler.assets.binding, "ASSETS");
  assert.equal(wrangler.assets.not_found_handling, "none");
  assert.equal(wrangler.observability.enabled, true);
  assert.equal(wrangler.images, undefined);
  assert.equal(wrangler.d1_databases, undefined);
  assert.match(workerSource, /vinext\/server\/app-router-entry/);
  assert.match(workerTypes, /ASSETS: Fetcher/);
  assert.doesNotMatch(workerTypes, /\bDB:/);
});
