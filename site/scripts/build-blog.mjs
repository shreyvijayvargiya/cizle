#!/usr/bin/env node
/**
 * Markdown blog → static HTML. Every post is a file in content/articles/<slug>.md (frontmatter + markdown); this script turns it into
 * finished, semantic HTML at BUILD time (syntax-highlighted code and prompt blocks, tables, accordions, FAQ, table of contents, share
 * links, related posts), so the HTML a crawler or an answer engine gets is the whole article, with no fetch and no client rendering.
 *
 * Output (git-ignored, rebuilt by `npm run content`):
 *   src/generated/blog-index.json     list of posts (no body) for the blog page, the nav search and the sitemap
 *   src/generated/blog/<slug>.json    one post: meta + html + faq + the markdown source (for the .md twin)
 *
 * Markdown extras:
 *   [TOC]                       the table of contents goes here (built from ## and ###; frontmatter `toc: 2` keeps it to ##)
 *   ```prompt                   a prompt: highlighted as markdown, with a Copy button and a character count
 *   ```ts / bash / json / ...   code: highlighted with shiki, with a Copy button
 *   ```mermaid                  a diagram (drawn in the browser by mermaid, the source stays in the HTML)
 *   :::details Title ... :::    an accordion (<details>)
 *   :::note ... :::             a call-out (<aside>)
 *   ## FAQ then ### Question    each question becomes an accordion and the page gets FAQPage JSON-LD
 *   <video>, <audio>, tables, images from /public: plain markdown / HTML, passed through
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import { createHighlighter } from "shiki";
import { SITE_DIR, SITE_URL, siteConfig } from "./skills-source.mjs";

const SRC = path.join(SITE_DIR, "content", "articles");
const OUT = path.join(SITE_DIR, "src", "generated");
const PUBLIC = path.join(SITE_DIR, "public");
fs.mkdirSync(path.join(OUT, "blog"), { recursive: true });
for (const f of fs.readdirSync(path.join(OUT, "blog"))) fs.rmSync(path.join(OUT, "blog", f));

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slugify = (s) => s.toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70) || "section";
const plain = (html) => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
const mdPlain = (s) => s.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1").replace(/[*_`]/g, "").replace(/\s+/g, " ").trim();

const LANGS = ["bash", "json", "typescript", "tsx", "javascript", "jsx", "yaml", "markdown", "html", "css", "python", "diff", "toml", "shellscript"];
const ALIAS = { ts: "typescript", js: "javascript", sh: "bash", shell: "bash", md: "markdown", yml: "yaml", py: "python", zsh: "bash", txt: "text", plaintext: "text" };
const hl = await createHighlighter({ themes: ["github-dark"], langs: LANGS });
const THEME = "github-dark";

/** Run fn over the lines outside fenced code blocks; fenced lines pass through untouched. */
function outsideFences(src, fn) {
	const lines = src.split("\n");
	const out = [];
	let buf = [];
	let fence = null;
	const flush = () => {
		if (buf.length) out.push(...fn(buf));
		buf = [];
	};
	for (const line of lines) {
		const m = line.match(/^(\s*)(`{3,}|~{3,})/);
		if (fence) {
			out.push(line);
			if (m && m[2][0] === fence.ch && m[2].length >= fence.len && line.trim() === m[2]) fence = null;
		} else if (m) {
			flush();
			fence = { ch: m[2][0], len: m[2].length };
			out.push(line);
		} else buf.push(line);
	}
	flush();
	return out.join("\n");
}

/** ## FAQ + ### Question → accordions, and collect the questions for FAQPage JSON-LD. */
function faqToDetails(lines, faq) {
	const out = [];
	let inFaq = false;
	let cur = null;
	const close = () => {
		if (!cur) return;
		const answer = cur.body.join("\n").trim();
		faq.push({ q: cur.q, a: mdPlain(answer) });
		out.push(`<details class="faq-item">`, `<summary><h3>${esc(cur.q)}</h3></summary>`, "", answer, "", "</details>", "");
		cur = null;
	};
	for (const line of lines) {
		const h2 = line.match(/^##\s+(.+)$/);
		if (h2) {
			close();
			inFaq = /^(faq|frequently asked questions|quick answers)\b/i.test(h2[1].trim());
			out.push(line);
			continue;
		}
		if (inFaq) {
			const h3 = line.match(/^###\s+(.+)$/);
			if (h3) {
				close();
				cur = { q: h3[1].trim(), body: [] };
			} else if (cur) cur.body.push(line);
			else out.push(line);
		} else out.push(line);
	}
	close();
	return out;
}

function blocks(src, faq) {
	let s = outsideFences(src, (lines) => faqToDetails(lines, faq));
	s = outsideFences(s, (lines) => {
		const t = lines.join("\n");
		return t
			.replace(/^:::details(?:[ \t]+(open))?[ \t]+(.+)\n([\s\S]*?)\n:::[ \t]*$/gm, (_, open, title, body) => `<details${open ? " open" : ""}>\n<summary>${esc(title.trim())}</summary>\n\n${body}\n\n</details>\n`)
			.replace(/^:::note[ \t]*\n([\s\S]*?)\n:::[ \t]*$/gm, (_, body) => `<aside class="callout">\n\n${body}\n\n</aside>\n`)
			.split("\n");
	});
	return s;
}

function build(file) {
	const slug = file.replace(/\.md$/, "");
	const { data, content } = matter(fs.readFileSync(path.join(SRC, file), "utf8"));
	for (const k of ["title", "description", "date"]) if (!data[k]) throw new Error(`blog ${slug}: frontmatter "${k}" is required`);
	if (String(data.description).length > 200) console.warn(`blog ${slug}: description is ${String(data.description).length} chars (aim for 150 to 160)`);
	const faq = [];
	const toc = [];
	const used = new Set();
	const marked = new Marked({ gfm: true });
	marked.use({
		renderer: {
			heading({ tokens, depth }) {
				const inner = this.parser.parseInline(tokens);
				let id = slugify(plain(inner));
				for (let n = 2; used.has(id); n++) id = `${slugify(plain(inner))}-${n}`;
				used.add(id);
				const d = Math.max(2, depth);
				if (d <= 3) toc.push({ depth: d, id, text: plain(inner) });
				return `<h${d} id="${id}">${inner}<a class="anchor" href="#${id}" aria-label="Link to this section">#</a></h${d}>\n`;
			},
			code({ text, lang }) {
				const l = (lang || "").trim().split(/\s+/)[0].toLowerCase();
				if (l === "mermaid") return `<figure class="diagram"><pre class="mermaid">${esc(text)}</pre></figure>\n`;
				const isPrompt = l === "prompt";
				const use = isPrompt ? "markdown" : ALIAS[l] || l;
				const known = hl.getLoadedLanguages().includes(use);
				let pre;
				if (known) pre = hl.codeToHtml(text, { lang: use, theme: THEME });
				else pre = `<pre class="shiki ${THEME}" tabindex="0"><code>${esc(text)}</code></pre>`;
				const label = isPrompt ? `Prompt · ${text.length.toLocaleString("en-US")} characters` : l && l !== "text" ? ({ typescript: "TypeScript", javascript: "JavaScript", bash: "Shell", json: "JSON", tsx: "TSX", yaml: "YAML", markdown: "Markdown", html: "HTML", css: "CSS", python: "Python" }[use] || l) : "Text";
				return `<figure class="code-block${isPrompt ? " is-prompt" : ""}"><figcaption><span class="code-label">${esc(label)}</span><button type="button" class="code-copy" data-copy aria-label="${isPrompt ? "Copy this prompt" : "Copy this code"}">Copy</button></figcaption>${pre}</figure>\n`;
			},
			link({ href, title, tokens }) {
				const text = this.parser.parseInline(tokens);
				const abs = /^https?:\/\//.test(href);
				const ownHost = abs && href.startsWith(SITE_URL);
				const to = ownHost ? href.slice(SITE_URL.length) || "/" : href;
				const ext = abs && !ownHost;
				return `<a href="${esc(to)}"${title ? ` title="${esc(title)}"` : ""}${ext ? ' rel="noopener noreferrer" target="_blank"' : ""}>${text}</a>`;
			},
			image({ href, title, text }) {
				return `<img src="${esc(href)}" alt="${esc(text)}"${title ? ` title="${esc(title)}"` : ""} loading="lazy" decoding="async" />`;
			},
		},
	});

	let body = content.trim();
	const h1 = body.match(/^#\s+(.+)\n/);
	if (h1) body = body.slice(h1[0].length);
	body = body.replace(/^!\[[^\]]*\]\([^)]*\)\s*$/m, ""); // a leading banner image: the page draws its own
	const source = body;
	body = blocks(body, faq);
	let html = marked.parse(body);
	html = html
		.replace(/<table>/g, '<div class="table-wrap" role="region" tabindex="0" aria-label="Table"><table>')
		.replace(/<\/table>/g, "</table></div>")
		.replace(/<video(?![^>]*preload)/g, '<video preload="none"')
		.replaceAll(`"${SITE_URL}/`, '"/');

	const depth = Number(data.toc || 3);
	const items = toc.filter((t) => t.depth <= depth);
	let tocHtml = "";
	{
		let open = false;
		let li = false;
		let out = "";
		for (const t of items) {
			if (t.depth === 2) {
				if (open) out += "</ol>";
				if (li) out += "</li>";
				out += `<li><a href="#${t.id}">${esc(t.text)}</a>`;
				open = false;
				li = true;
			} else {
				if (!open) out += "<ol>";
				open = true;
				out += `<li><a href="#${t.id}">${esc(t.text)}</a></li>`;
			}
		}
		if (open) out += "</ol>";
		if (li) out += "</li>";
		tocHtml = `<nav class="toc${items.length > 14 ? " toc-long" : ""}" aria-labelledby="toc-title"><p class="toc-title" id="toc-title">In this article</p><ol>${out}</ol></nav>`;
	}
	if (/<p>\[TOC\]<\/p>/.test(html)) html = html.replace(/<p>\[TOC\]<\/p>/, tocHtml);
	else html = tocHtml + html;

	const prose = body.split(/```[\s\S]*?```/).join(" ");
	const words = prose.split(/\s+/).filter(Boolean).length;
	const minutes = Math.max(1, Math.round(words / 230));
	const date = new Date(data.date).toISOString().slice(0, 10);
	const updated = new Date(data.updated || data.date).toISOString().slice(0, 10);
	const banner = `/blog-media/${slug}.png`;
	if (!fs.existsSync(path.join(PUBLIC, banner))) console.warn(`blog ${slug}: banner ${banner} is missing (run: npm run blog:banners)`);
	const wordCount = words;
	return { slug, title: String(data.title), description: String(data.description).trim(), date, updated, tags: data.tags || [], kicker: data.kicker || (data.tags?.[0] ?? "cizle"), related: data.related || [], toc: items, faq, banner, minutes, wordCount, html, source: source.replaceAll("](/", `](${SITE_URL}/`), keywords: data.keywords || data.tags || [] };
}

const posts = fs
	.readdirSync(SRC)
	.filter((f) => f.endsWith(".md"))
	.map(build)
	.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

const share = (p) => {
	const url = `${SITE_URL}/blog/${p.slug}`;
	return {
		x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(p.title)}&url=${encodeURIComponent(url)}`,
		linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
		url,
	};
};
const ICON = {
	x: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
	linkedin: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/></svg>',
	link: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>',
};
const fmt = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

for (const p of posts) {
	const s = share(p);
	const rel = (p.related.length ? p.related.map((r) => posts.find((x) => x.slug === r)).filter(Boolean) : posts.filter((x) => x.slug !== p.slug)).slice(0, 3);
	const head = `<header class="post-head"><figure class="post-banner"><img src="${p.banner}" width="1200" height="630" alt="${esc(p.title)}: cizle blog banner" fetchpriority="high" decoding="async" /></figure><h1>${esc(p.title)}</h1><p class="post-desc">${esc(p.description)}</p><div class="post-meta"><p class="post-meta-info"><time datetime="${p.date}">${fmt(p.date)}</time><span aria-hidden="true">·</span><span>${p.minutes} min read</span><span aria-hidden="true">·</span><span>By <a href="/">cizle</a></span></p><div class="post-share" role="group" aria-label="Share this article"><a href="${esc(s.x)}" target="_blank" rel="noopener noreferrer" aria-label="Share on X" title="Share on X">${ICON.x}</a><a href="${esc(s.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" title="Share on LinkedIn">${ICON.linkedin}</a><button type="button" data-copy-link="${esc(s.url)}" aria-label="Copy link" title="Copy link">${ICON.link}</button></div></div></header>`;
	const foot = `<footer class="post-foot"><section aria-labelledby="keep-reading"><h2 id="keep-reading">Keep reading</h2><ul class="post-related">${rel.map((r) => `<li><a href="/blog/${r.slug}"><img src="${r.banner}" width="1200" height="630" alt="" loading="lazy" decoding="async" /><span class="rel-title">${esc(r.title)}</span><span class="rel-desc">${esc(r.description)}</span></a></li>`).join("")}</ul></section><nav aria-label="Explore cizle" class="post-explore"><h2 id="explore">Explore cizle</h2><ul><li><a href="/videos">Video prompts</a></li><li><a href="/images">Image prompts</a></li><li><a href="/audio">Audio library</a></li><li><a href="/pro">Pro packs</a></li><li><a href="/sources">Creators and sources</a></li><li><a href="/blog">All articles</a></li></ul></nav><p class="post-tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</p><p class="post-credit">Written by the <a href="/">cizle</a> team. Last updated <time datetime="${p.updated}">${fmt(p.updated)}</time>. Every prompt credits the person who made it; see <a href="/sources">the creators page</a>. <a href="/blog/${p.slug}.md">Read this article as Markdown</a>.</p></footer>`;
	p.html = `<article class="post" itemscope itemtype="https://schema.org/Article">${head}<div class="post-body prose-cizle" itemprop="articleBody">${p.html}</div>${foot}</article>`;
	p.share = s;
	const url = s.url;
	p.ld = [
		{ "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.description, image: [`${SITE_URL}${p.banner}`], datePublished: p.date, dateModified: p.updated, mainEntityOfPage: { "@type": "WebPage", "@id": url }, url, inLanguage: "en", wordCount: p.wordCount, keywords: p.keywords.join(", "), articleSection: p.kicker, isAccessibleForFree: true, author: { "@type": "Organization", name: siteConfig.name, url: SITE_URL }, publisher: { "@type": "Organization", name: siteConfig.name, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.svg` } } },
		{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", SITE_URL], ["Blog", `${SITE_URL}/blog`], [p.title, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
		...(p.faq.length ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : []),
	];
}

fs.writeFileSync(path.join(OUT, "blog-index.json"), JSON.stringify(posts.map(({ html, source, faq, toc, ld, share, ...m }) => ({ ...m, faqCount: faq.length })), null, 1));
for (const p of posts) fs.writeFileSync(path.join(OUT, "blog", `${p.slug}.json`), JSON.stringify(p));
// the legacy JSON outputs are gone: nothing fetches the blog at runtime any more
console.log(`blog: ${posts.length} posts (${posts.map((p) => `${p.slug} ${p.minutes}m ${p.faq.length}faq`).join(", ")}) → src/generated/blog/ for ${siteConfig.name}`);
