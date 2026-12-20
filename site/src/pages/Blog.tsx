import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { copyText } from "@/components/CopyButton";
import { Skeleton } from "@/components/ui/misc";
import { useHead } from "@/lib/head";
import { useTheme } from "@/lib/theme";
import { SITE } from "@/lib/config";
import index from "@/generated/blog-index.json";

/**
 * The blog is markdown (content/articles/*.md), turned into finished semantic HTML at build time by scripts/build-blog.mjs.
 * The same HTML is written into the prerendered page for crawlers and answer engines; here React only shows it and adds the small
 * behaviours that need JS: Copy buttons, copy link, in-app links and the Mermaid diagrams. Nothing is fetched from an API.
 */
type Meta = (typeof index)[number];
type Full = Meta & { html: string; faq: { q: string; a: string }[]; ld: object[] };
const loaders = import.meta.glob("../generated/blog/*.json") as Record<string, () => Promise<{ default: Full }>>;

const fmtDate = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export function BlogPage() {
	useHead({
		title: "Blog: video prompts, audio and Claude Code guides | cizle",
		description: "Guides to making launch videos, app previews and ads with Claude Code: copy-paste video prompts, the Pro packs explained, and the best free audio, with every creator credited.",
		path: "/blog",
		image: "/blog-media/top-50-video-prompts-for-founders-creators-and-saas-builders.png",
		jsonLd: [
			{ "@context": "https://schema.org", "@type": "Blog", name: "cizle blog", url: `${SITE.url}/blog`, blogPost: index.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE.url}/blog/${p.slug}`, datePublished: p.date, image: `${SITE.url}${p.banner}` })) },
			{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE.url }, { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` }] },
		],
	});
	return (
		<div className="mx-auto max-w-[1200px] px-[var(--margin)] py-12 sm:py-16">
			<h1 className="display" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", maxWidth: "16ch" }}>Guides for making videos with Claude</h1>
			<p className="mt-4 max-w-xl text-lg text-muted-foreground">Copy-paste prompts, the best free audio, and what is inside the Pro packs. Every post shows the work and credits the people who made it.</p>
			<ul className="mt-10 grid gap-6 sm:grid-cols-2">
				{index.map((p, i) => (
					<li key={p.slug} className={i === 0 ? "sm:col-span-2" : ""}>
						<article className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-surface transition-colors hover:bg-tile-2">
							<img src={p.banner} width={1200} height={630} alt="" loading={i < 2 ? "eager" : "lazy"} className="aspect-[1200/630] w-full object-cover" />
							<div className="flex flex-1 flex-col p-5 sm:p-6">
								<p className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
									<time dateTime={p.date}>{fmtDate(p.date)}</time>·<span>{p.minutes} min read</span>·<span>{p.kicker}</span>
								</p>
								<h2 className="mt-2 text-xl font-semibold tracking-tight text-balance">
									<Link to="/blog/$slug" params={{ slug: p.slug }} className="after:absolute after:inset-0">{p.title}</Link>
								</h2>
								<p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
							</div>
						</article>
					</li>
				))}
			</ul>
		</div>
	);
}

export function BlogPostPage({ slug }: { slug: string }) {
	const meta = index.find((p) => p.slug === slug);
	const [post, setPost] = useState<Full | null>(null);
	const ref = useRef<HTMLDivElement>(null);
	const navigate = useNavigate();
	const { resolved } = useTheme();

	useEffect(() => {
		setPost(null);
		const load = loaders[`../generated/blog/${slug}.json`];
		if (load) load().then((m) => setPost(m.default));
	}, [slug]);

	useHead({
		enabled: Boolean(meta),
		title: meta ? `${meta.title} | cizle` : "Article not found | cizle",
		description: meta?.description ?? "",
		path: `/blog/${slug}`,
		image: meta?.banner,
		type: "article",
		jsonLd: post?.ld,
	});

	// scroll to #section once the article is in the page
	useEffect(() => {
		if (post && location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
	}, [post]);

	// Mermaid: the diagram source is in the HTML; the library is only loaded when a post has one
	useEffect(() => {
		const root = ref.current;
		if (!post || !root) return;
		const nodes = [...root.querySelectorAll<HTMLElement>("pre.mermaid")];
		if (!nodes.length) return;
		let dead = false;
		import("mermaid").then(({ default: mermaid }) => {
			if (dead) return;
			mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: resolved === "dark" ? "dark" : "neutral", fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif", themeVariables: { fontSize: "15px" }, flowchart: { useMaxWidth: false } });
			for (const n of nodes) {
				n.dataset.src ??= n.textContent ?? "";
				n.removeAttribute("data-processed");
				n.textContent = n.dataset.src;
			}
			mermaid.run({ nodes }).catch(() => {});
		});
		return () => {
			dead = true;
		};
	}, [post, resolved]);

	const onClick = async (e: MouseEvent<HTMLDivElement>) => {
		const t = e.target as HTMLElement;
		const copy = t.closest<HTMLElement>("[data-copy]");
		if (copy) {
			const text = copy.closest("figure")?.querySelector("code")?.textContent ?? "";
			if (await copyText(text)) {
				copy.textContent = "Copied";
				toast.success("Copied to clipboard");
				setTimeout(() => (copy.textContent = "Copy"), 1800);
			} else toast.error("Could not copy");
			return;
		}
		const link = t.closest<HTMLElement>("[data-copy-link]");
		if (link) {
			if (await copyText(link.dataset.copyLink || location.href)) toast.success("Link copied");
			return;
		}
		const a = t.closest<HTMLAnchorElement>("a[href]");
		if (a && a.origin === location.origin && !a.target && !e.metaKey && !e.ctrlKey && !e.shiftKey && !a.pathname.endsWith(".md") && a.pathname !== location.pathname) {
			e.preventDefault();
			navigate({ to: (a.pathname + a.search + a.hash) as never });
		}
	};

	if (!meta)
		return (
			<div className="mx-auto max-w-[1200px] px-[var(--margin)] py-20">
				<h1 className="display text-4xl">Article not found</h1>
				<p className="mt-3 text-muted-foreground">It may have moved. <Link to="/blog" className="underline">See all articles</Link>.</p>
			</div>
		);
	return (
		<div ref={ref} onClick={onClick}>
			{post ? <div dangerouslySetInnerHTML={{ __html: post.html }} /> : (
				<div className="post">
					<Skeleton className="aspect-[1200/630] w-full" />
					<h1>{meta.title}</h1>
					<p className="post-desc">{meta.description}</p>
				</div>
			)}
		</div>
	);
}
