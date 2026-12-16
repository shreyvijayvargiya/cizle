import { useEffect, useState, type ReactNode } from "react";
import { useSearch } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/utils";
import { useHead } from "@/lib/head";

/**
 * The pitch deck, in the cizle theme and in code: seven slides of 1920 x 1080. /deck shows one slide scaled to the window (arrow keys, or click the
 * sides); /deck?all=1 lays all seven out full size, one under the other, to screenshot each. Numbers are the library as it is today; a dashed tile is
 * a blank to fill in before sending.
 */
const NUMBERS = { prompts: "7,843", skills: "1,345", audio: "373", languages: "15" };

const Eyebrow = ({ children }: { children: ReactNode }) => <p className="text-[26px] font-medium tracking-[0.08em] text-muted-foreground uppercase">{children}</p>;
const H = ({ children, className }: { children: ReactNode; className?: string }) => <h2 className={cn("font-display text-[104px] leading-[0.98] font-medium tracking-[-0.04em] [text-wrap:balance]", className)}>{children}</h2>;
const Tile = ({ children, className, tone = "surface" }: { children: ReactNode; className?: string; tone?: "surface" | "ink" | "accent" | "dashed" }) => (
	<div className={cn("rounded-[28px] p-10", tone === "surface" && "bg-surface", tone === "ink" && "bg-field-2 text-field-2-ink", tone === "accent" && "bg-field-1 text-field-1-ink", tone === "dashed" && "border-2 border-dashed border-input text-muted-foreground", className)}>{children}</div>
);
const Status = ({ live, label }: { live: boolean; label?: string }) => <span className={cn("shrink-0 rounded-full px-5 py-1.5 text-[22px] font-medium", live ? "bg-field-1 text-field-1-ink" : "border-2 border-dashed border-input text-muted-foreground")}>{label ?? (live ? "Live" : "Building")}</span>;

const SLIDES: { title: string; body: ReactNode }[] = [
	{
		title: "Cover",
		body: (
			<div className="flex h-full flex-col justify-between">
				<Logo className="[&_svg]:h-[64px]" />
				<div>
					<Eyebrow>AI creative production infrastructure</Eyebrow>
					<H className="mt-8 text-[168px]">Plain words in.<br />Finished media out.</H>
					<p className="mt-10 max-w-[1280px] text-[44px] leading-[1.25] text-muted-foreground">Cizle turns an ordinary instruction into a production-ready video, image or sound, for people and for the AI agents that work for them.</p>
				</div>
				<div className="flex gap-4 text-[28px] font-medium">{["Video", "Image", "Audio"].map((x) => <span key={x} className="rounded-full bg-surface px-8 py-3">{x}</span>)}<span className="rounded-full bg-field-1 px-8 py-3 text-field-1-ink">Web · API · MCP</span></div>
			</div>
		),
	},
	{
		title: "Problem",
		body: (
			<div className="grid h-full grid-cols-[1.05fr_1fr] gap-16">
				<div className="flex flex-col justify-between">
					<div><Eyebrow>The problem</Eyebrow><H className="mt-8">Good generative media still takes a specialist.</H></div>
					<p className="text-[44px] leading-[1.25] text-muted-foreground">Most teams get one lucky render, then cannot repeat it. The skill is not in the model. It is in the instructions.</p>
				</div>
				<div className="grid grid-cols-2 content-center gap-6">
					{[["Prompting", "What to write, in what order"], ["Camera direction", "Shot, move, lens, pace"], ["Composition & lighting", "What makes it look finished"], ["Sound design", "Music and effects that fit"], ["Model choice", "Which model for which job"]].map(([t, d], k) => (
						<Tile key={t} tone={k === 4 ? "ink" : "surface"} className={cn("min-h-[250px]", k === 4 && "col-span-2 min-h-[200px]")}><p className="font-display text-[54px] leading-none font-medium tracking-[-0.02em]">{t}</p><p className="mt-5 text-[30px] leading-snug opacity-70">{d}</p></Tile>
					))}
				</div>
			</div>
		),
	},
	{
		title: "Solution",
		body: (
			<div className="flex h-full flex-col justify-between">
				<div><Eyebrow>The solution</Eyebrow><H className="mt-8 max-w-[1500px]">Say what you want. Get the finished asset.</H></div>
				<div className="grid grid-cols-4 gap-6">
					{[["1", "Describe", "In plain words, a product URL or your own assets."], ["2", "Translate", "Cizle turns intent into structured creative instructions."], ["3", "Route", "The right generation model is chosen for the job."], ["4", "Deliver", "A finished video, image or audio file, ready to use."]].map(([n, t, d], k) => (
						<Tile key={n} tone={k === 3 ? "accent" : "surface"} className="flex min-h-[420px] flex-col justify-between"><span className="font-display text-[110px] leading-none font-medium opacity-30">{n}</span><div><p className="font-display text-[62px] leading-none font-medium tracking-[-0.03em]">{t}</p><p className="mt-5 text-[32px] leading-snug opacity-75">{d}</p></div></Tile>
					))}
				</div>
			</div>
		),
	},
	{
		title: "Infrastructure",
		body: (
			<div className="grid h-full grid-cols-[0.8fr_1.2fr] gap-16">
				<div className="flex flex-col justify-between">
					<div><Eyebrow>Why infrastructure</Eyebrow><H className="mt-8 text-[100px]">One interface for humans and agents.</H></div>
					<p className="max-w-[640px] text-[30px] leading-[1.25] text-muted-foreground">A person uses the web app. An agent calls the same layers through API or MCP.</p>
				</div>
				<div className="flex flex-col justify-center gap-4">
					{[
						["Access", "Web app · API · MCP", "Humans and AI agents, one front door", true, "accent", "Web + MCP live"],
						["Generation engine", "Intent → instructions → model routing → render", "Natural language, URL or assets in; finished asset out", false, "surface"],
						["Creative intelligence", `${NUMBERS.prompts} prompts · ${NUMBERS.skills} skills · ${NUMBERS.audio} audio clips`, "Curated, credited, searchable, in 15 languages", true, "surface"],
					].map(([t, m, d, live, tone, label]) => (
						<Tile key={t as string} tone={tone as "accent" | "surface"} className="flex items-center justify-between gap-8 py-8">
							<div><p className="font-display text-[56px] leading-none font-medium tracking-[-0.03em]">{t as string}</p><p className="mt-3 text-[30px] font-medium">{m as string}</p><p className="mt-2 text-[26px] opacity-65">{d as string}</p></div>
							<Status live={live as boolean} label={label as string | undefined} />
						</Tile>
					))}
				</div>
			</div>
		),
	},
	{
		title: "Customers",
		body: (
			<div className="flex h-full flex-col justify-between">
				<div><Eyebrow>Who it is for</Eyebrow><H className="mt-8 max-w-[1560px]">Teams that need a steady supply of creative.</H></div>
				<div className="grid grid-cols-3 gap-6">
					{[["SaaS companies", "Product and launch videos for every release, without a studio."], ["Ad agencies", "Many ad variants per client, per platform, per week."], ["Content teams", "Explainers, shorts and sound beds on a calendar, not a wish."]].map(([t, d], k) => (
						<Tile key={t} tone={k === 0 ? "accent" : "surface"} className="min-h-[300px]"><p className="font-display text-[64px] leading-[1] font-medium tracking-[-0.03em]">{t}</p><p className="mt-6 text-[32px] leading-snug opacity-75">{d}</p></Tile>
					))}
				</div>
				<div className="flex flex-wrap gap-3 text-[26px] font-medium">{["Launch videos", "Meta · TikTok · Google ads", "Explainers", "Background music & effects", "Agent-made content"].map((x) => <span key={x} className="rounded-full bg-surface px-6 py-2.5">{x}</span>)}</div>
			</div>
		),
	},
	{
		title: "Today",
		body: (
			<div className="flex h-full flex-col justify-between">
				<div><Eyebrow>What exists today</Eyebrow><H className="mt-8">The creative intelligence layer is built.</H></div>
				<div className="grid grid-cols-4 gap-6">
					{[[NUMBERS.prompts, "prompts", "video and image, each with its creator and source"], [NUMBERS.skills, "skills", "ready-to-run Claude Code skills"], [NUMBERS.audio, "audio clips", "music, effects and ambience, licensed"], [NUMBERS.languages, "languages", "searchable across all of them"]].map(([n, t, d], k) => (
						<Tile key={t} tone={k === 0 ? "ink" : "surface"} className="min-h-[290px] p-8"><p className="font-display text-[124px] leading-none font-medium tracking-[-0.05em]">{n}</p><p className="mt-4 text-[40px] font-medium">{t}</p><p className="mt-2 text-[24px] leading-snug opacity-65">{d}</p></Tile>
					))}
				</div>
				<div className="grid grid-cols-[1fr_1fr_1fr] gap-6">
					<Tile className="py-6"><p className="text-[30px] leading-snug"><b className="font-semibold">Web app live.</b> Browse, preview, copy.</p></Tile>
					<Tile className="py-6"><p className="text-[30px] leading-snug"><b className="font-semibold">MCP server live.</b> Agents search and open the library.</p></Tile>
					<Tile tone="dashed" className="py-6"><p className="text-[28px] leading-snug">[ Add: users, usage, revenue or pilots ]</p></Tile>
				</div>
			</div>
		),
	},
	{
		title: "Vision",
		body: (
			<div className="grid h-full grid-cols-[1.1fr_0.9fr] gap-16">
				<div className="flex flex-col justify-between">
					<div><Eyebrow>Where this goes</Eyebrow><H className="mt-8">Professional production, without professional prompting.</H></div>
					<p className="text-[40px] leading-[1.25] text-muted-foreground">Every company, and every agent working for one, can ask for finished creative the way they ask for a payment or an email.</p>
				</div>
				<div className="flex flex-col justify-center gap-5">
					{[["Now", "Library, web app and MCP access", "accent"], ["Next", "Generation engine: URL or brief in, finished asset out", "surface"], ["Then", "API for agents and teams, billed per finished asset", "surface"]].map(([t, d, tone]) => (
						<Tile key={t} tone={tone as "accent" | "surface"} className="flex items-center gap-8 py-9"><span className="font-display w-[170px] shrink-0 text-[72px] leading-none font-medium tracking-[-0.03em]">{t}</span><span className="text-[34px] leading-snug">{d}</span></Tile>
					))}
					<Tile tone="dashed" className="py-9"><p className="text-[30px]">[ Add: the ask, and what it unlocks in 12 months ]</p></Tile>
				</div>
			</div>
		),
	},
];

function Frame({ i, children }: { i: number; children: ReactNode }) {
	return (
		<div className="relative h-[1080px] w-[1920px] shrink-0 overflow-hidden bg-background text-foreground" style={{ fontFamily: "var(--font-sans)" }}>
			<div className="absolute inset-0 px-[110px] pt-[100px] pb-[130px]">{children}</div>
			<div className="absolute inset-x-[110px] bottom-[44px] flex items-center justify-between text-[24px] text-muted-foreground"><span className="font-medium">cizle · AI creative production infrastructure</span><span className="tabular-nums">{String(i + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}</span></div>
		</div>
	);
}

export function DeckPage() {
	const all = Boolean((useSearch({ strict: false }) as { all?: string }).all);
	const [i, setI] = useState(0);
	const [box, setBox] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
	useHead({ title: "cizle deck", description: "Pitch deck.", path: "/deck", noindex: true });
	useEffect(() => {
		const key = (e: KeyboardEvent) => { if (e.key === "ArrowRight" || e.key === " ") setI((n) => Math.min(SLIDES.length - 1, n + 1)); if (e.key === "ArrowLeft") setI((n) => Math.max(0, n - 1)); };
		const size = () => setBox({ w: window.innerWidth, h: window.innerHeight });
		window.addEventListener("keydown", key); window.addEventListener("resize", size);
		return () => (window.removeEventListener("keydown", key), window.removeEventListener("resize", size));
	}, []);
	if (all) return <div className="fixed inset-0 z-[70] overflow-auto bg-muted"><div className="mx-auto flex w-[1920px] flex-col gap-10 py-10">{SLIDES.map((s, k) => <div key={s.title} id={`slide-${k + 1}`}><Frame i={k}>{s.body}</Frame></div>)}</div></div>;
	const scale = Math.min(box.w / 1920, box.h / 1080);
	return (
		<div className="fixed inset-0 z-[70] grid place-items-center overflow-hidden bg-muted">
			<div style={{ width: 1920 * scale, height: 1080 * scale }}><div style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}><Frame i={i}>{SLIDES[i].body}</Frame></div></div>
			<button type="button" aria-label="Previous slide" onClick={() => setI((n) => Math.max(0, n - 1))} className="absolute inset-y-0 left-0 w-[14%] cursor-w-resize opacity-0" />
			<button type="button" aria-label="Next slide" onClick={() => setI((n) => Math.min(SLIDES.length - 1, n + 1))} className="absolute inset-y-0 right-0 w-[14%] cursor-e-resize opacity-0" />
		</div>
	);
}
