import clsx from "clsx";

/**
 * Colour themes for the audio pictures. Each is a gradient background and four ink colours, all plain Tailwind classes (written out in full so the
 * compiler finds them). The canvas cannot read a class, so AudioViz renders four hidden swatches with the ink classes and reads their computed colours.
 */
export type AudioTheme = { id: string; name: string; bg: string; inks: [string, string, string, string]; dot: string };
export const THEMES: AudioTheme[] = [
	{ id: "neon", name: "Neon", bg: "bg-gradient-to-br from-indigo-950 via-fuchsia-900 to-violet-900", inks: ["text-fuchsia-400", "text-cyan-300", "text-violet-300", "text-pink-300"], dot: "bg-gradient-to-br from-fuchsia-500 to-cyan-300" },
	{ id: "aurora", name: "Aurora", bg: "bg-gradient-to-br from-slate-950 via-emerald-900 to-teal-800", inks: ["text-emerald-300", "text-cyan-300", "text-lime-300", "text-teal-200"], dot: "bg-gradient-to-br from-emerald-400 to-cyan-300" },
	{ id: "sunset", name: "Sunset", bg: "bg-gradient-to-br from-rose-950 via-orange-800 to-amber-600", inks: ["text-amber-200", "text-rose-300", "text-orange-200", "text-yellow-100"], dot: "bg-gradient-to-br from-orange-500 to-rose-400" },
	{ id: "ocean", name: "Ocean", bg: "bg-gradient-to-br from-sky-950 via-blue-800 to-cyan-700", inks: ["text-cyan-200", "text-sky-300", "text-blue-200", "text-teal-200"], dot: "bg-gradient-to-br from-sky-500 to-cyan-300" },
	{ id: "candy", name: "Candy", bg: "bg-gradient-to-br from-fuchsia-600 via-pink-500 to-orange-400", inks: ["text-white", "text-yellow-200", "text-pink-100", "text-cyan-100"], dot: "bg-gradient-to-br from-pink-500 to-yellow-300" },
	{ id: "forest", name: "Forest", bg: "bg-gradient-to-br from-green-950 via-emerald-800 to-lime-700", inks: ["text-lime-300", "text-emerald-200", "text-yellow-200", "text-green-100"], dot: "bg-gradient-to-br from-lime-400 to-emerald-500" },
	{ id: "violet", name: "Violet", bg: "bg-gradient-to-br from-violet-950 via-purple-700 to-indigo-600", inks: ["text-violet-200", "text-fuchsia-300", "text-sky-300", "text-indigo-100"], dot: "bg-gradient-to-br from-violet-500 to-sky-400" },
	{ id: "fire", name: "Fire", bg: "bg-gradient-to-br from-red-950 via-red-700 to-orange-500", inks: ["text-yellow-200", "text-orange-200", "text-red-100", "text-amber-300"], dot: "bg-gradient-to-br from-red-500 to-yellow-300" },
];
/** the theme a clip gets by default: spread across the list by its id, so a grid is a mix of colours */
export const themeFor = (id: string) => THEMES[[...id].reduce((s, ch) => (s * 31 + ch.charCodeAt(0)) >>> 0, 7) % THEMES.length];
export const themeById = (id: string | undefined, fallback: string) => THEMES.find((t) => t.id === id) ?? themeFor(fallback);
export { clsx };
