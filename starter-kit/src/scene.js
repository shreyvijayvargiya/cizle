/** Deterministic template: everything on screen is a pure function of t. Open with ?t=2.5 (and &aspect=9:16) to see one frame. */
const q = new URLSearchParams(location.search);
const [timing, brand] = await Promise.all(["/timing.json", "/ref/brand.json"].map((u) => fetch(u).then((r) => r.json())));
const aspect = q.get("aspect") || timing.aspect;
const { width: W, height: H } = brand.aspects[aspect];
const $ = (id) => document.getElementById(id);
const clamp = (x) => Math.min(1, Math.max(0, x));
const out = (x) => 1 - Math.pow(1 - clamp(x), 3);

const root = document.documentElement.style;
root.setProperty("--u", `${Math.min(W, H) / 100}px`);
root.setProperty("--accent", brand.colors.accent);
root.setProperty("--muted", brand.colors.muted);
root.setProperty("--heading", brand.fonts.heading);
Object.assign($("stage").style, { width: `${W}px`, height: `${H}px`, color: brand.colors.fg, fontFamily: brand.fonts.body });
$("logo").src = `/${brand.logo}`;

const el = (cls, text) => Object.assign(document.createElement("div"), { className: cls, textContent: text || "" });
const scenes = timing.scenes.map((s) => {
	const box = el("scene");
	const kicker = el("kicker", s.kicker), title = el("title"), sub = el("sub", s.sub), chips = el("chips");
	const words = s.title.split(" ").map((w) => Object.assign(document.createElement("span"), { textContent: w }));
	words.forEach((w) => title.append(w, " "));
	const pills = (s.chips || []).map((c) => el("chip", c));
	chips.append(...pills);
	box.append(kicker, title, sub, chips);
	$("scenes").append(box);
	return { ...s, box, kicker, words, sub, pills };
});

const place = (node, p, dy) => {
	node.style.opacity = p;
	node.style.transform = `translateY(${(1 - p) * dy}px)`;
};

window.renderAt = (t) => {
	const u = Math.min(W, H) / 100;
	const x = 50 + Math.sin(t * 0.7) * 26, y = 42 + Math.cos(t * 0.5) * 20;
	$("bg").style.background = `radial-gradient(circle at ${x}% ${y}%, ${brand.colors.accent}55, transparent 46%), radial-gradient(circle at ${100 - x}% ${100 - y}%, ${brand.colors.accent2}4d, transparent 50%), ${brand.colors.bg}`;
	for (const [i, s] of scenes.entries()) {
		const local = t - s.start;
		const last = i === scenes.length - 1;
		const visible = t >= s.start && (t < s.end || last);
		s.box.style.display = visible ? "flex" : "none";
		if (!visible) continue;
		const leave = last ? 1 : clamp((s.end - t) / 0.25);
		s.box.style.opacity = leave;
		s.box.style.transform = `scale(${1 + local * 0.012})`;
		// the first scene starts part-way in, so frame 1 is already lit
		const head = i === 0 ? local + 0.35 : local;
		place(s.kicker, out(head / 0.4), 2 * u);
		s.words.forEach((w, k) => place(w, out((head - 0.08 - k * 0.07) / 0.45), 5 * u));
		place(s.sub, out((local - 0.45) / 0.5), 3 * u);
		s.pills.forEach((c, k) => place(c, out((local - 0.3 - k * 0.2) / 0.4), 4 * u));
	}
	$("bar").style.width = `${(clamp(t / timing.duration) * 100).toFixed(3)}%`;
};
window.stage = { width: W, height: H, fps: timing.fps, duration: timing.duration };
await document.fonts.ready;
await $("logo").decode().catch(() => {});
window.renderAt(Number(q.get("t") || 0));
window.ready = true;
