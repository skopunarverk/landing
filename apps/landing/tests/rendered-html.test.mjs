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

test("server-renders the Sköpunarverk overall homepage with all five projects", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Sköpunarverk｜让世界被书写，也被运行<\/title>/i);
  assert.match(html, /让世界被书写/);
  assert.match(html, /TheWorldBook/);
  assert.match(html, /Sevara/);
  assert.match(html, /Sekai/);
  assert.match(html, /Voxim/);
  assert.match(html, /ex_mmo_cluster/);
  assert.match(html, /href="\/worldbook\/"/);
  assert.match(html, /href="\/sevara\/"/);
  assert.match(html, /href="\/sekai"/);
  assert.match(html, /href="\/voxim"/);
  assert.match(html, /href="\/runtime"/);
  assert.match(html, /sk-product-nav/);
  assert.match(html, /Voxim_0\.1\.3_x64-setup\.exe/);
  assert.match(html, /Voxim_0\.1\.6_aarch64\.dmg/);
  assert.match(html, /538dcb683e12ea045e2481adae01b00048e0872724470fcccd11285204464b1b/);
  assert.match(html, /https:\/\/account\.hemifuture\.cn\/auth/);
  assert.match(html, /981599415/);
  assert.doesNotMatch(html, /href="\/v2"/);
  assert.match(html, /property="og:image" content="http:\/\/localhost:3000\/og-skopunarverk\.png"/i);
  assert.doesNotMatch(html, /Genesis Initiative|>GENESIS</i);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
  assert.match(html, /class="site-skip-link" href="#top"/i);
  assert.match(html, /rel="icon" href="http:\/\/localhost:3000\/favicon\.svg"/i);
  assert.doesNotMatch(html, /\/voxim\/favicon\.svg/i);
  assert.doesNotMatch(html, /href="\/worldbook\/"[^>]*target="_blank"/i);
});

test("returns 404 for removed v2 route", async () => {
  const response = await render("/v2");
  assert.equal(response.status, 404);
});

test("server-renders the Sekai multi-page cartographic site", async () => {
  const routes = [
    ["/sekai", /经得起物理推敲/, /\/sekai\/globe-3d-dark\.webp/],
    ["/sekai/climate", /Stommel/, /DiagnosticSeasonalV1/],
    ["/sekai/gallery", /六组可复现实机视图/, /\/sekai\/climate-koppen-wind\.webp/],
    ["/sekai/roadmap", /社会层 WIP/, /M1/],
  ];

  for (const [route, patternA, patternB] of routes) {
    const response = await render(route);
    assert.equal(response.status, 200, `${route} must return 200`);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    const html = await response.text();
    assert.match(html, patternA);
    assert.match(html, patternB);
    assert.match(html, /sk-product-nav/);
    assert.match(html, /class="site-skip-link" href="#sekai-main"/i);
    assert.match(html, /https:\/\/hemifuture\.github\.io\/sekai\//);
    assert.doesNotMatch(html, /Genesis Initiative|>GENESIS</i);
  }

  const homeHtml = await (await render("/sekai")).text();
  assert.match(homeHtml, /<title>Sekai｜物理驱动的球面世界与气候生成器 · Sköpunarverk<\/title>/i);
  assert.match(homeHtml, /property="og:image" content="http:\/\/localhost:3000\/sekai\/og-sekai\.png"/i);

  for (const asset of [
    "globe-3d-dark.webp",
    "climate-koppen-wind.webp",
    "ocean-currents-dark.webp",
    "equal-earth-relief.webp",
    "coastline-lod.webp",
    "minerals-dark.webp",
    "og-sekai.png",
  ]) {
    await access(new URL(`../public/sekai/${asset}`, import.meta.url));
  }
});

test("server-renders the Voxim multi-page UE 5.8 client site", async () => {
  const routes = [
    ["/voxim", /体素为世界真值/, /\/voxim\/qinglan-dusk\.webp/],
    ["/voxim/rendering", /Nanite/, /SM_VoximMaster/],
    ["/voxim/magic", /拟态护盾/, /\/voxim\/fireblast-hot-vs-cold\.webp/],
    ["/voxim/gameplay", /素石 · 玉衡/, /\/voxim\/qinglan-combat-day\.webp/],
    ["/voxim/gallery", /十组 UE 5\.8 实机画面/, /\/voxim\/magic-aspects-12\.webp/],
  ];

  for (const [route, patternA, patternB] of routes) {
    const response = await render(route);
    assert.equal(response.status, 200, `${route} must return 200`);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    const html = await response.text();
    assert.match(html, patternA);
    assert.match(html, patternB);
    assert.match(html, /sk-product-nav/);
    assert.match(html, /class="site-skip-link" href="#voxim-main"/i);
    assert.match(html, /src="\/voxim\/voxim-appicon-dark\.svg"/);
    assert.match(html, /rel="icon" href="http:\/\/localhost:3000\/voxim\/favicon\.svg"/i);
    assert.match(html, /rel="apple-touch-icon" href="http:\/\/localhost:3000\/voxim\/apple-touch-icon\.png"/i);
    assert.doesNotMatch(html, />VX<\/span>/);
    assert.doesNotMatch(html, /Genesis Initiative|>GENESIS</i);
  }

  const homeHtml = await (await render("/voxim")).text();
  assert.match(homeHtml, /<title>Voxim｜UE 5\.8 原生体素 MMO 客户端 · Sköpunarverk<\/title>/i);
  assert.match(homeHtml, /property="og:image" content="http:\/\/localhost:3000\/voxim\/og-voxim\.png"/i);
  assert.match(homeHtml, /Voxim_0\.1\.3_x64-setup\.exe/);
  assert.match(homeHtml, /6054492a8d9d6065af1e497e36edbf6eb8d45f646aa3f3e4fcc2a9475996eee8/);
  assert.match(homeHtml, /Voxim_0\.1\.6_aarch64\.dmg/);
  assert.match(homeHtml, /538dcb683e12ea045e2481adae01b00048e0872724470fcccd11285204464b1b/);
  assert.match(homeHtml, /public-macos/);
  assert.match(homeHtml, /981599415/);

  for (const asset of [
    "qinglan-dusk.webp",
    "qinglan-night.webp",
    "qinglan-combat-day.webp",
    "ruyuan-garden.webp",
    "fireblast-hot-vs-cold.webp",
    "magic-aspects-12.webp",
    "spell-workshop.webp",
    "spell-library-16.webp",
    "prefab-editor-v05.webp",
    "seasons-foliage.webp",
    "og-voxim.png",
    "voxim-appicon-dark.svg",
    "favicon.svg",
    "apple-touch-icon.png",
  ]) {
    await access(new URL(`../public/voxim/${asset}`, import.meta.url));
  }
});

test("server-renders the ex_mmo_cluster multi-page runtime site", async () => {
  const routes = [
    ["/runtime", /每个体素皆为服务端真值/, /voxim_server/],
    ["/runtime/architecture", /gate_server/, /mmo_contracts/],
    ["/runtime/simulation", /7 层人体热力学/, /sevara-ir-v1/],
    ["/runtime/npc", /人机同权/, /SpendBudget/],
  ];

  for (const [route, patternA, patternB] of routes) {
    const response = await render(route);
    assert.equal(response.status, 200, `${route} must return 200`);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    const html = await response.text();
    assert.match(html, patternA);
    assert.match(html, patternB);
    assert.match(html, /sk-product-nav/);
    assert.match(html, /class="site-skip-link" href="#runtime-main"/i);
    assert.doesNotMatch(html, /Genesis Initiative|>GENESIS</i);
  }
});

test("keeps the design system, shared components, and motion contracts explicit", async () => {
  const [
    page,
    layout,
    css,
    theme,
    sharedCss,
    siteConfig,
    siteHeader,
    actionLink,
    sectionHeading,
    principleList,
    revealManager,
    packageJson,
  ] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/styles/theme.css", import.meta.url), "utf8"),
    readFile(new URL("../app/styles/shared.css", import.meta.url), "utf8"),
    readFile(new URL("../app/lib/site.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/components/site/SiteHeader.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/ui/ActionLink.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/ui/SectionHeading.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/ui/PrincipleList.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/motion/RevealManager.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /Project Constellation/);
  assert.match(layout, /lang="zh-CN"/);
  assert.match(layout, /new URL\("\/og-skopunarverk\.png", metadataBase\)/);
  assert.match(css, /@import "tailwindcss"/);
  assert.match(css, /@import "\.\/styles\/theme\.css"/);
  assert.match(theme, /@theme inline/);
  assert.match(theme, /\[data-visual="voxel"\]/);
  assert.match(sharedCss, /prefers-reduced-motion: reduce/);
  assert.match(siteConfig, /from "@skopunarverk\/brand"/);
  assert.match(packageJson, /"@skopunarverk\/brand": "workspace:\*"/);
  assert.match(packageJson, /"@skopunarverk\/ui": "workspace:\*"/);
  assert.match(layout, /import "@skopunarverk\/ui\/styles\.css"/);
  assert.match(siteHeader, /SiteHeader/);
  assert.match(actionLink, /ActionLink/);
  assert.match(sectionHeading, /SectionHeading/);
  assert.match(principleList, /PrincipleList/);
  assert.match(revealManager, /data-v2-reveal-ready/);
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
    ["PrincipleList", "../app/components/ui/PrincipleList.tsx"],
    ["SectionHeading", "../app/components/ui/SectionHeading.tsx"],
    ["StatusBadge", "../app/components/ui/StatusBadge.tsx"],
    ["BrandLockup", "../app/components/site/BrandLockup.tsx"],
    ["DownloadSection", "../app/components/site/DownloadSection.tsx"],
    ["NavigationLinks", "../app/components/site/NavigationLinks.tsx"],
    ["SiteFooter", "../app/components/site/SiteFooter.tsx"],
    ["SiteHeader", "../app/components/site/SiteHeader.tsx"],
    ["RevealManager", "../app/components/motion/RevealManager.tsx"],
  ];

  for (const [componentName, relativePath] of sharedComponents) {
    const source = await readFile(new URL(relativePath, import.meta.url), "utf8");
    assert.match(source, new RegExp(`export function ${componentName}\\b`));
    assert.equal(source.match(/^export function /gm)?.length, 1, `${relativePath} must define exactly one public component`);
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
