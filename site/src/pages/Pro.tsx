import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { ArrowRight01Icon, Download01Icon, LockIcon, PlayIcon } from "@hugeicons/core-free-icons";
import { CopyButton } from "@/components/CopyButton";
import { HoverScale } from "@/components/HoverScale";
import { Icon } from "@/components/Icon";
import { KitButton, KitCard } from "@/pages/MotionKit";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useGate } from "@/lib/gate";
import { track } from "@/lib/funnel";
import { useHead } from "@/lib/head";
import kit from "@/lib/kit.json";
import { fmtSeconds, packOnSale, proCheckoutUrl, useOwnsPack, useProManifest, useProPrompts, type ProManifest, type ProPack, type ProPrompt } from "@/lib/pro";

/** Pay button. A pack with a checkout product opens checkout; until then every buy button goes to the Motion Studio Kit on Gumroad. */
function useBuy() {
	const { user } = useAuth();
	const navigate = useNavigate();
	return (slug: string) => {
		track("checkout_clicks");
		if (!packOnSale(slug)) {
			window.location.href = kit.url;
			return;
		}
		if (!user) return navigate({ to: "/login", search: { next: `/pro/${slug}` } });
		const url = proCheckoutUrl({ slug, uid: user.uid, email: user.email, name: user.name });
		if (url) window.location.href = url;
		else toast.error("Checkout could not be opened");
	};
}

function Loading() {
	return (
		<div className="board pt-6 pb-4">
			<div className="board-w">
				<div className="tile h-72 animate-pulse" />
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ hub */

export function ProPage() {
	const m = useProManifest();
	const buy = useBuy();
	useHead({
		title: "Cizle Pro: tested video prompt packs for founders, ad creators and editors | cizle",
		description: "Prompt packs with a demo video for every prompt: SaaS launch videos, app previews, ad variants, motion graphics and client deliverables. Download as a folder, paste into Claude Code.",
		path: "/pro",
	});
	if (!m.data) return <Loading />;
	const { packs, price, bundle } = m.data;
	const total = packs.reduce((a, p) => a + p.count, 0);
	return (
		<div className="board pt-6 pb-4">
			<div className="board-w">
				<div className="reveal px-1 pt-4">
					<p className="text-base text-muted-foreground">Cizle Pro</p>
					<h1 className="display mt-2" style={{ fontSize: "clamp(2.75rem, 7vw, 7rem)" }}>
						Video prompts,
						<br />
						tested and packed
					</h1>
					<p className="mt-6 max-w-[52ch] text-lg">
						{total} prompts in {packs.length} packs, each with a demo video you can watch before you pay. Pick the pack for what you make, paste a prompt into Claude Code and get the same kind of video.
					</p>
					<div className="mt-6 flex flex-wrap items-center gap-4">
						<KitButton />
						<Link to="/pro/motion-studio-kit" className="text-base underline underline-offset-4">What is in the Motion Studio Kit</Link>
					</div>
				</div>

				<ul className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-2 md:grid-cols-2 xl:grid-cols-3">
					{packs.map((p, i) => (
						<li key={p.slug} className="reveal" style={{ ["--i" as string]: i }}>
							<PackTile pack={p} price={price} />
						</li>
					))}
				</ul>

				<KitCard />

				<section aria-labelledby="bundle" className="mt-2 grid gap-2 md:grid-cols-12">
					<div className="tile-accent reveal p-6 sm:p-8 md:col-span-7">
						<h2 id="bundle" className="statement">All {packs.length} packs</h2>
						<p className="display mt-3" style={{ fontSize: "clamp(3.5rem, 6vw, 5.5rem)" }}>${bundle}</p>
						<p className="mt-1 text-base">One payment, {total} prompts, every future update to these packs. Instead of ${price * packs.length} bought one by one.</p>
						{packOnSale("bundle") ? (
							<Button className="mt-5 bg-background text-foreground hover:bg-tile-2" size="lg" onClick={() => buy("bundle")}>
								Get all packs · ${bundle}
							</Button>
						) : (
							<>
								<p className="mt-4 text-base">The packs are not on sale yet. The Motion Studio Kit is available now, with its own 30 prompts.</p>
								<Button className="mt-3 bg-background text-foreground hover:bg-tile-2" size="lg" onClick={() => buy("bundle")}>
									Get the Motion Studio Kit
								</Button>
							</>
						)}
					</div>
					<div className="tile reveal p-6 sm:p-8 md:col-span-5" style={{ ["--i" as string]: 1 }}>
						<h2 className="statement">What you download</h2>
						<ul className="mt-4 space-y-2 text-base">
							<li>A folder you can unzip: one markdown file per prompt, plus a README.</li>
							<li>The demo video and image for every prompt, saved next to it.</li>
							<li>Credits for each prompt and what you may use it for.</li>
						</ul>
						<p className="mt-4 text-base">Two prompts per pack are free to read when you sign in. <Link to="/pricing" className="underline underline-offset-4">Premium</Link> is a separate subscription for the whole library.</p>
					</div>
				</section>

				<section aria-labelledby="how" className="mt-2">
					<ol id="how" className="grid gap-2 text-base md:grid-cols-3">
						{[["1. Watch", "Every prompt has the video it produced. If you like the result, you want the prompt."], ["2. Paste", "Copy the prompt, fill the [BRACKETS] with your product or brief, paste it into Claude Code."], ["3. Ship", "Open the MP4 it renders on your machine. Yours to post, with no watermark."]].map(([h, t], i) => (
							<li key={h} className="tile reveal p-6" style={{ ["--i" as string]: i }}>
								<strong className="statement block">{h}</strong>
								<span className="mt-2 block">{t}</span>
							</li>
						))}
					</ol>
				</section>
			</div>
		</div>
	);
}

function PackTile({ pack, price }: { pack: ProPack; price: number }) {
	const covers = pack.prompts.slice(0, 4);
	return (
		<HoverScale className="h-full">
		<Link to="/pro/$slug" params={{ slug: pack.slug }} className="group flex h-full flex-col overflow-hidden rounded-xl bg-surface outline-none transition-colors hover:bg-tile-2 focus-visible:ring-2 focus-visible:ring-ring">
			<div className="grid aspect-video grid-cols-4 gap-px overflow-hidden bg-field-2">
				{covers.map((c) => (
					<img key={c.id} src={c.image} alt="" loading="lazy" className="size-full object-cover" />
				))}
			</div>
			<div className="flex flex-1 flex-col p-5">
				<p className="text-base text-muted-foreground">{pack.icp}</p>
				<h2 className="mt-1 text-2xl leading-tight tracking-[-0.03em]">{pack.name}</h2>
				<p className="mt-2 text-base">{pack.pitch}</p>
				<p className="mt-auto flex items-center justify-between pt-4 text-base">
					<span>{pack.count} prompts · ${price}</span>
					<span className="inline-flex items-center gap-1 font-medium">See the demos <Icon icon={ArrowRight01Icon} size={16} /></span>
				</p>
			</div>
		</Link>
		</HoverScale>
	);
}

/* ------------------------------------------------------------------ pack */

export function ProPackPage({ slug }: { slug: string }) {
	const m = useProManifest();
	const pack = m.data?.packs.find((p) => p.slug === slug);
	const owned = useOwnsPack(slug);
	const full = useProPrompts(slug, owned);
	const buy = useBuy();
	const { locked, openGate } = useGate();
	useHead({
		enabled: Boolean(pack),
		title: pack ? `${pack.name}: ${pack.count} video prompts with demos | cizle Pro` : "Cizle Pro",
		description: pack ? `${pack.pitch} ${pack.count} prompts, each with a demo video. For ${pack.icp.toLowerCase()}.` : "",
		path: `/pro/${slug}`,
	});
	if (m.isLoading) return <Loading />;
	if (!pack || !m.data) {
		return (
			<div className="board pt-6 pb-4">
				<div className="board-w tile p-8">
					<h1 className="statement">That pack does not exist</h1>
					<p className="mt-3 text-base"><Link to="/pro" className="underline underline-offset-4">See all packs</Link></p>
				</div>
			</div>
		);
	}
	const { price, bundle } = m.data;
	const others = m.data.packs.filter((p) => p.slug !== slug);
	const mins = Math.round(pack.prompts.reduce((a, p) => a + p.seconds, 0) / 60);
	return (
		<div className="board pt-6 pb-4">
			<div className="board-w">
				<p className="reveal px-1 text-base text-muted-foreground"><Link to="/pro" className="underline underline-offset-4">Cizle Pro</Link> / {pack.name}</p>
				<section className="mt-2 grid gap-2 md:grid-cols-12">
					<div className="reveal px-1 pt-2 md:col-span-7">
						<h1 className="display" style={{ fontSize: "clamp(2.5rem, 5.6vw, 5.5rem)" }}>{pack.name}</h1>
						<p className="mt-5 max-w-[48ch] text-lg">{pack.pitch}</p>
						<p className="mt-3 text-base text-muted-foreground">For {pack.icp.toLowerCase()}. {pack.count} prompts, about {mins} minutes of demo video.</p>
					</div>
					<aside className="tile-accent reveal p-6 sm:p-7 md:col-span-5" style={{ ["--i" as string]: 1 }} aria-label="Buy this pack">
						{owned ? (
							<>
								<h2 className="statement">You own this pack</h2>
								<p className="mt-2 text-base">Every prompt below is unlocked. The folder download arrives with checkout.</p>
							</>
						) : !packOnSale(pack.slug) ? (
							<>
								<h2 className="statement">This pack is not on sale yet</h2>
								<p className="mt-2 text-base">The Motion Studio Kit is available now. It is a separate product with its own 30 prompts, and does not include this pack.</p>
								<Button className="mt-5 bg-background text-foreground hover:bg-tile-2" size="lg" onClick={() => buy(pack.slug)}>
									Get the Motion Studio Kit
								</Button>
							</>
						) : (
							<>
								<p className="display" style={{ fontSize: "clamp(3.25rem, 5vw, 4.75rem)" }}>${price}</p>
								<p className="mt-1 text-base">One payment, yours to keep. {pack.count} prompts, demo videos and a README, as a folder you unzip.</p>
								<div className="mt-5 flex flex-wrap gap-2">
									<Button className="bg-background text-foreground hover:bg-tile-2" size="lg" onClick={() => buy(pack.slug)}>
										Get this pack · ${price}
									</Button>
									<Button variant="ghost" size="lg" className="text-inherit hover:bg-black/15" onClick={() => buy("bundle")}>
										All {m.data.packs.length} packs · ${bundle}
									</Button>
								</div>
								<p className="mt-4 text-sm">Secure checkout by Dodo Payments · 7-day refund · {pack.zipMB} MB download</p>
							</>
						)}
					</aside>
				</section>

				<section aria-labelledby="inside" className="mt-8">
					<div className="flex flex-wrap items-end justify-between gap-2 px-1">
						<h2 id="inside" className="statement">The {pack.count} prompts</h2>
						<p className="text-base text-muted-foreground">{pack.prompts.filter((p) => p.sample).length} are free to read · press play on any demo</p>
					</div>
					<ul className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-2 md:grid-cols-2 xl:grid-cols-3">
						{pack.prompts.map((p, i) => (
							<li key={p.id} className="reveal" style={{ ["--i" as string]: Math.min(i, 6) }}>
								<PromptCard p={p} owned={owned} full={full.data?.[p.id]} guestLocked={locked} onSignIn={() => openGate("read the free sample prompts")} onSale={packOnSale(pack.slug)} onBuy={() => buy(pack.slug)} price={price} />
							</li>
						))}
					</ul>
				</section>

				<section aria-labelledby="more" className="mt-8">
					<h2 id="more" className="statement px-1">More packs</h2>
					<ul className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-2 md:grid-cols-2 xl:grid-cols-3">
						{others.slice(0, 3).map((o) => (
							<li key={o.slug}><PackTile pack={o} price={price} /></li>
						))}
					</ul>
				</section>
			</div>
		</div>
	);
}

function Demo({ p }: { p: ProPrompt }) {
	const [on, setOn] = useState(false);
	return (
		<div className="relative aspect-video overflow-hidden bg-field-2">
			{on ? (
				<video src={p.video} poster={p.image} controls autoPlay playsInline preload="metadata" className="size-full bg-black object-contain" />
			) : (
				<button type="button" onClick={() => setOn(true)} aria-label={`Play the demo: ${p.title}`} className="group absolute inset-0 outline-none focus-visible:ring-2 focus-visible:ring-ring">
					<img src={p.image} alt={`Demo of ${p.title}`} loading="lazy" className="size-full object-cover" />
					<span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-lg bg-background px-3 py-1.5 text-[13px] font-medium transition-transform group-hover:scale-[1.03]">
						<Icon icon={PlayIcon} size={14} /> Play demo{p.seconds ? ` · ${fmtSeconds(p.seconds)}` : ""}
					</span>
				</button>
			)}
		</div>
	);
}

/** Placeholder lines for a locked prompt. Not the prompt: the real text never reaches the page until it is unlocked. */
const GHOST = ["w-11/12", "w-full", "w-10/12", "w-full", "w-8/12", "w-9/12"];

function PromptCard({ p, owned, full, guestLocked, onSignIn, onBuy, price, onSale }: { onSale: boolean; p: ProPrompt; owned: boolean; full?: string; guestLocked: boolean; onSignIn: () => void; onBuy: () => void; price: number }) {
	const [open, setOpen] = useState(false);
	const text = owned ? full : p.sample && !guestLocked ? p.text : undefined;
	const state: "open" | "sign-in" | "locked" = text ? "open" : p.sample && guestLocked ? "sign-in" : "locked";
	return (
		<HoverScale className="h-full">
		<article className="flex h-full flex-col overflow-hidden rounded-xl bg-surface">
			<Demo p={p} />
			<div className="flex flex-1 flex-col p-5">
				<p className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
					<span>#{p.n}</span>
					{p.format ? <span>· {p.format}</span> : null}
					{p.sample && !owned ? <span className="rounded-md bg-field-1 px-1.5 py-0.5 text-xs font-medium text-field-1-ink">Free sample</span> : null}
				</p>
				<h3 className="mt-1 text-xl leading-tight tracking-[-0.02em]">{p.title}</h3>
				{p.line ? <p className="mt-1.5 text-base text-muted-foreground">{p.line}</p> : null}

				<div className="mt-4">
					{state === "open" ? (
						<>
							<pre className={`whitespace-pre-wrap rounded-lg bg-background p-3 font-mono text-[13px] leading-snug ${open ? "max-h-[28rem] overflow-y-auto" : "max-h-40 overflow-hidden"}`}>{text}</pre>
							<div className="mt-2 flex flex-wrap gap-2">
								<CopyButton text={text!} label="Copy prompt" done="Prompt copied" variant="default" />
								<Button variant="secondary" onClick={() => setOpen((o) => !o)}>{open ? "Show less" : "Read all"}</Button>
							</div>
						</>
					) : (
						<div className="relative overflow-hidden rounded-lg bg-background p-3" aria-label={state === "sign-in" ? "Free sample, sign in to read" : "Locked prompt"}>
							<div aria-hidden className="space-y-2 blur-[3px] select-none">
								{GHOST.map((w, k) => (
									<div key={k} className={`h-2.5 rounded-full bg-tile-2 ${w}`} />
								))}
							</div>
							<div className="absolute inset-0 grid place-items-center bg-background/55 p-3">
								{state === "sign-in" ? (
									<Button onClick={onSignIn}><Icon icon={LockIcon} size={14} /> Sign in to read this sample</Button>
								) : (
									<Button variant="brand" onClick={onBuy}><Icon icon={LockIcon} size={14} /> {onSale ? `Unlock with the pack · $${price}` : "Not on sale yet · Get the kit"}</Button>
								)}
							</div>
						</div>
					)}
				</div>
				<p className="mt-auto flex items-center justify-between gap-2 pt-4 text-sm text-muted-foreground">
					<span>{p.rights === "original" ? "Original to cizle" : `By ${p.credit}`}</span>
					<span className="inline-flex items-center gap-1"><Icon icon={Download01Icon} size={13} /> {p.chars.toLocaleString()} chars</span>
				</p>
			</div>
		</article>
		</HoverScale>
	);
}

export type { ProManifest };
