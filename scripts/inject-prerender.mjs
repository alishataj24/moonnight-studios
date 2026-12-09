import { readFileSync, writeFileSync } from "node:fs"

const mod = await import(new URL("../.ssr/entry-server.js", import.meta.url).href)
// React hoists image preloads into the fragment when there is no document.
// They belong in <head>, and leaving them in #root breaks hydration.
const body = mod.render().replace(/<link rel="preload"[^>]*>/g, "")
if (!body.includes("Moonnight Studios")) {
  console.error("prerender: rendered HTML is missing the studio name")
  process.exit(1)
}

const file = new URL("../dist/index.html", import.meta.url)
const html = readFileSync(file, "utf8")
const placeholder = '<div id="root"></div>'
if (!html.includes(placeholder)) {
  console.error("prerender: root placeholder missing from dist/index.html")
  process.exit(1)
}

writeFileSync(file, html.replace(placeholder, `<div id="root">${body}</div>`))
console.log("prerender: wrote studio HTML into dist/index.html")
