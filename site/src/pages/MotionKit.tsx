import { Link } from "@tanstack/react-router";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/funnel";
import { useHead } from "@/lib/head";
import kit from "@/lib/kit.json";

export function KitButton() {
	return (
		<Button asChild variant="brand" size="lg">
			<a href={kit.url} target="_blank" rel="noopener noreferrer" onClick={() => track("checkout_clicks")}>
				Get the kit on Gumroad <Icon icon={ArrowRight01Icon} size={16} />
			</a>
		</Button>
	);
}

/** The kit on the /pro hub. */
export function KitCard() {
	return (
		<section aria-labelledby="kit" className="mt-2 grid gap-2 md:grid-cols-12">
			<Link to="/pro/motion-studio-kit" className="reveal overflow-hidden rounded-xl bg-field-2 outline-none focus-visible:ring-2 focus-visible:ring-ring md:col-span-7 md:flex md:items-center">
				<img src={kit.cover} alt={kit.name} width={1920} height={1080} className="h-auto w-full" />
			</Link>
			<div className="tile reveal flex flex-col p-6 sm:p-8 md:col-span-5" style={{ ["--i" as string]: 1 }}>
				<div className="flex items-start gap-4">
					<img src={kit.thumb} alt="" width={1200} height={1200} loading="lazy" className="size-20 shrink-0 rounded-lg" />
					<h2 id="kit" className="statement">{kit.name}</h2>
				</div>
				<ul className="mt-4 space-y-2 text-base">
					{kit.specs.map(([h]) => (
						<li key={h}>{h}</li>
					))}
				</ul>
				<div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
					<KitButton />
					<Link to="/pro/motion-studio-kit" className="text-base underline underline-offset-4">Read the docs</Link>
				</div>
			</div>
		</section>
	);
}

export function MotionKitPage() {
	useHead({ title: `${kit.title} | cizle`, description: kit.description, path: kit.path, image: kit.cover });
	return (
		<div className="board pt-6 pb-4">
			<div className="board-w">
				<p className="px-1 text-base text-muted-foreground"><Link to="/pro" className="underline underline-offset-4">Cizle Pro</Link> / Motion Studio Kit</p>
				<img src={kit.cover} alt={kit.name} width={1920} height={1080} className="mt-3 w-full rounded-xl" />
				<header className="px-1 pt-6">
					<h1 className="display" style={{ fontSize: "clamp(2.5rem, 5.6vw, 5.5rem)" }}>{kit.name}</h1>
					<p className="mt-4 max-w-[60ch] text-lg">{kit.description}</p>
					<div className="mt-5"><KitButton /></div>
				</header>

				<section aria-labelledby="architecture" className="mt-10">
					<h2 id="architecture" className="statement px-1">How it works</h2>
					<ul className="mt-3 grid gap-2 md:grid-cols-2 xl:grid-cols-3">
						{kit.architecture.map(([h, t]) => (
							<li key={h} className="tile p-6">
								<h3 className="text-xl tracking-[-0.02em]">{h}</h3>
								<p className="mt-2 text-base">{t}</p>
							</li>
						))}
					</ul>
				</section>

				<section aria-labelledby="quickstart" className="tile mt-2 p-6 sm:p-8">
					<h2 id="quickstart" className="statement">Quickstart</h2>
					<ol className="mt-4 space-y-4">
						{kit.steps.map(([h, cmd], i) => (
							<li key={cmd}>
								<p className="text-base">{i + 1}. {h}</p>
								<pre className="mt-1 overflow-x-auto rounded-lg bg-background p-3 font-mono text-[13px]">{cmd}</pre>
							</li>
						))}
					</ol>
					<p className="mt-4 text-base">Then add your facts to <code>ref/brand.json</code>, open the folder in Claude Code and ask the director agent for your video.</p>
				</section>

				<section aria-labelledby="faq" className="tile mt-2 p-6 sm:p-8">
					<h2 id="faq" className="statement">Questions</h2>
					<Accordion type="single" collapsible className="mt-3">
						{kit.faq.map(([q, a], i) => (
							<AccordionItem key={q} value={`q${i}`}>
								<AccordionTrigger>{q}</AccordionTrigger>
								<AccordionContent>{a}</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</section>

				<section className="tile-accent mt-2 p-6 sm:p-8">
					<h2 className="statement">Get the folder</h2>
					<p className="mt-2 text-base">Licensed for your own work and for client videos.</p>
					<div className="mt-4"><KitButton /></div>
				</section>
			</div>
		</div>
	);
}
