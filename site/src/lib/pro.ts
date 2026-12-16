import { useQuery } from "@tanstack/react-query";
import { DEV_UNLOCK, env, SITE } from "./config";

export type ProPrompt = {
	n: number;
	id: string;
	title: string;
	line: string;
	format: string;
	bring: string;
	credit: string;
	rights: "original" | "community";
	post: string;
	image: string;
	video: string;
	seconds: number;
	chars: number;
	/** one of the free samples: its text ships in the manifest, behind the sign-in wall */
	sample: boolean;
	text?: string;
};
export type ProPack = { slug: string; name: string; icp: string; pitch: string; count: number; originals: number; zipMB: number; cover: string; prompts: ProPrompt[] };
export type ProManifest = { price: number; bundle: number; packs: ProPack[] };

/** Public manifest of the packs: titles, demo images and videos, and the free samples. Full prompt text is not in it. */
export function useProManifest() {
	return useQuery({
		queryKey: ["pro-manifest"],
		staleTime: 10 * 60_000,
		queryFn: async (): Promise<ProManifest> => {
			const res = await fetch("/pro/manifest.json");
			if (!res.ok) throw new Error("The Pro packs could not be loaded.");
			return res.json();
		},
	});
}

/**
 * Does this visitor own the pack? Frontend only for now: true in a local dev build with VITE_DEV_UNLOCK=1.
 * When checkout lands, the Dodo webhook writes `packs: [slug]` (or "all") on users/{uid} and this reads it through useAuth().
 */
export function useOwnsPack(_slug: string) {
	return DEV_UNLOCK;
}

/** Full text of every prompt in a pack. Served only by the dev server today; the paid endpoint replaces it with the webhook. */
export function useProPrompts(slug: string, enabled: boolean) {
	return useQuery({
		queryKey: ["pro-prompts", slug],
		enabled,
		staleTime: 30 * 60_000,
		queryFn: async (): Promise<Record<string, string>> => {
			const res = await fetch(`/pro-private/${slug}.json`);
			if (!res.ok) throw new Error("The full prompts could not be loaded.");
			return res.json();
		},
	});
}

/**
 * Dodo hosted checkout for a pack, when VITE_DODO_PRODUCT_PRO_<SLUG> (or _BUNDLE) is set. Null until then, so the CTA falls back to an
 * early-access email instead of a dead link.
 */
export function proCheckoutUrl({ slug, uid, email, name }: { slug: string; uid: string; email: string; name?: string }) {
	const key = `VITE_DODO_PRODUCT_PRO_${slug.replace(/-/g, "_").toUpperCase()}`;
	const product = env(key);
	if (!product) return null;
	const base = (env("VITE_DODO_CHECKOUT_BASE") || "https://checkout.dodopayments.com/buy").replace(/\/+$/, "");
	const q = new URLSearchParams({ quantity: "1", email, redirect_url: `${window.location.origin}/pro/${slug}?payment=success`, metadata_uid: uid, metadata_pack: slug });
	if (name) q.set("fullName", name);
	return `${base}/${product}?${q.toString()}`;
}

export const earlyAccessMail = (what: string) =>
	`mailto:${SITE.email}?subject=${encodeURIComponent(`Cizle Pro early access: ${what}`)}&body=${encodeURIComponent("Hi, I would like early access to this cizle Pro pack. My email is ")}`;

export const fmtSeconds = (s: number) => (s >= 60 ? `${Math.floor(s / 60)}m ${s % 60 ? `${s % 60}s` : ""}`.trim() : `${s}s`);
