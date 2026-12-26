/**
 * The video director: a guided, step-by-step way to make a video with Claude Code. The server holds no session. Claude carries a small
 * `brief` object from step to step; each call returns what to do, the one question to ask (with Skip as the default) and the next step.
 * It reads the library, the voice list and the skill list; it renders nothing itself.
 */
import { find, loadIndex, search, SITE_URL } from "./catalog.js";
import SKILLS from "./video-skills.json" with { type: "json" };
export const SKILL_LIST_URL = "https://ihatereading.in/claude-for-video-editors";

/** Free neural voices the `edge-tts` command line tool can speak (pip install edge-tts). Names are the voice ids. */
export const VOICES = [
	{ id: "en-US-JennyNeural", lang: "English (US)", who: "woman", tone: "warm, clear, friendly" },
	{ id: "en-US-AriaNeural", lang: "English (US)", who: "woman", tone: "confident, product-launch" },
	{ id: "en-US-GuyNeural", lang: "English (US)", who: "man", tone: "calm, narrator" },
	{ id: "en-US-ChristopherNeural", lang: "English (US)", who: "man", tone: "deep, trailer" },
	{ id: "en-US-AnaNeural", lang: "English (US)", who: "girl", tone: "young, playful (a child voice)" },
	{ id: "en-GB-SoniaNeural", lang: "English (UK)", who: "woman", tone: "polished" },
	{ id: "en-GB-RyanNeural", lang: "English (UK)", who: "man", tone: "crisp" },
	{ id: "en-IN-NeerjaNeural", lang: "English (India)", who: "woman", tone: "friendly, clear" },
	{ id: "en-IN-PrabhatNeural", lang: "English (India)", who: "man", tone: "steady" },
	{ id: "hi-IN-SwaraNeural", lang: "Hindi", who: "woman", tone: "warm" },
	{ id: "hi-IN-MadhurNeural", lang: "Hindi", who: "man", tone: "calm" },
	{ id: "ta-IN-PallaviNeural", lang: "Tamil", who: "woman", tone: "clear" },
	{ id: "ta-IN-ValluvarNeural", lang: "Tamil", who: "man", tone: "steady" },
	{ id: "te-IN-ShrutiNeural", lang: "Telugu", who: "woman", tone: "clear" },
	{ id: "te-IN-MohanNeural", lang: "Telugu", who: "man", tone: "steady" },
	{ id: "bn-IN-TanishaaNeural", lang: "Bengali", who: "woman", tone: "clear" },
	{ id: "bn-IN-BashkarNeural", lang: "Bengali", who: "man", tone: "steady" },
	{ id: "mr-IN-AarohiNeural", lang: "Marathi", who: "woman", tone: "clear" },
	{ id: "mr-IN-ManoharNeural", lang: "Marathi", who: "man", tone: "steady" },
	{ id: "gu-IN-DhwaniNeural", lang: "Gujarati", who: "woman", tone: "clear" },
	{ id: "gu-IN-NiranjanNeural", lang: "Gujarati", who: "man", tone: "steady" },
	{ id: "kn-IN-SapnaNeural", lang: "Kannada", who: "woman", tone: "clear" },
	{ id: "kn-IN-GaganNeural", lang: "Kannada", who: "man", tone: "steady" },
	{ id: "ml-IN-SobhanaNeural", lang: "Malayalam", who: "woman", tone: "clear" },
	{ id: "ml-IN-MidhunNeural", lang: "Malayalam", who: "man", tone: "steady" },
];

export function findVoices({ who, language } = {}) {
	const lang = String(language || "").toLowerCase();
	return VOICES.filter((v) => (!who || who === "any" || v.who === who) && (!lang || v.lang.toLowerCase().includes(lang)));
}

export function findSkills({ query, category, limit = 12 } = {}) {
	const words = String(query || "").toLowerCase().split(/\s+/).filter(Boolean);
	const rows = SKILLS.filter((s) => (!category || s.category.toLowerCase() === category.toLowerCase()) && words.every((w) => `${s.name} ${s.repo} ${s.category}`.toLowerCase().includes(w)));
	return { total: rows.length, categories: [...new Set(SKILLS.map((s) => s.category))], items: rows.slice(0, limit).map((s) => ({ ...s, url: `https://github.com/${s.repo}` })), reference: SKILL_LIST_URL };
}

const SKIP = { label: "Skip", description: "Use the default and move on" };
const OTHER_NOTE = "The person can always type their own answer through Other.";

/** The rules every step follows, so Claude behaves the same in each. */
const RULES = [
	"One step at a time. Do the work first (scrape, search), then ask ONE question with the options below, then wait.",
	"Ask with AskUserQuestion (radio for one choice, checkboxes for several). Put Skip first: it is the default and keeps the step's default.",
	"After the answer, write it into the `brief` and call `video_step` for the next step. Never jump ahead and never render before the last confirm.",
	"If the person wants to change something, change only that and ask the same question again.",
];

const STEPS = ["concept", "theme", "audio", "script", "skills", "preview", "build"];

function stepConcept(brief, origin, index) {
	const q = [brief.goal, brief.brand?.name, brief.brand?.category].filter(Boolean).join(" ");
	let hits = index ? search(index, { q, limit: 8 }).items : [];
	if (index && !hits.length) hits = search(index, { q: brief.goal || "launch video", limit: 8 }).items;
	if (index && !hits.length) {
		const seen = new Map();
		for (const w of `${brief.goal || ""} ${brief.brand?.category || ""}`.split(/\W+/).filter((x) => x.length > 3)) for (const r of search(index, { q: w, limit: 4 }).items) seen.set(r.id, r);
		hits = [...seen.values()].slice(0, 8);
	}
	if (index && !hits.length) hits = search(index, { kind: "skill", limit: 8 }).items;
	return {
		title: "Pick the video idea",
		do: [
			`Find what the video is for: ${brief.goal || "ask the person in one line"}.`,
			"Show the matches below as options. Open the best one with `get` and read its scenes before you ask.",
			"If nothing fits, call `search` with different words (platform, format, mood).",
		],
		matches: hits.map((r) => ({ id: r.id, name: r.title, kind: r.kind, category: r.category, aspect: r.aspect || undefined, duration: r.duration || undefined, url: r.url })),
		ask: { question: "Which of these should the video follow?", header: "Idea", multiSelect: false, options: [...hits.slice(0, 3).map((r) => ({ label: r.title.slice(0, 40), description: `${r.kind} ${r.id}` })), { label: "Search again", description: "Try other words" }, SKIP], default: "Skip: use the first match" },
		save: "brief.concept = { id, name, scenes[] }",
	};
}

function stepTheme(brief) {
	const url = brief.brand?.url;
	return {
		title: "Brand, theme and design",
		do: [
			url ? `Read ${url} (fetch the page and its CSS). Pull: brand name, logo, primary and accent colours, background, font families, corner radius, tone of voice.` : "Ask for the website or repo to read; without one, ask for two colours and a font.",
			"Write design tokens as JSON: { colors: { bg, fg, primary, accent }, fonts: { heading, body }, radius, motion: { ease, speed } }.",
			"Describe the theme for the WHOLE video in one line, then one design note per scene (background, layout, hero element) drawn from the chosen idea's scenes.",
			"Image generation follows the tokens: every scene image uses these colours and fonts. Do not generate images yet; the preview step does.",
		],
		options: {
			motion: ["clean cuts", "smooth push-ins", "kinetic type", "3D glass", "hand-drawn sketch", "isometric", "terminal and code"],
			themes: ["dark keynote", "light minimal", "brand colour wash", "glass and gradient", "blueprint", "editorial paper"],
		},
		ask: { question: "Use this theme for every scene?", header: "Theme", multiSelect: false, options: [{ label: "Confirm", description: "Use the scraped tokens and the scene notes" }, { label: "Dark keynote", description: "Black, one bright accent, large type" }, { label: "Light minimal", description: "White, thin lines, calm motion" }, SKIP], default: "Skip: use the scraped tokens" },
		save: "brief.theme = { tokens, summary, scenes[] }, brief.motion",
	};
}

function stepAudio() {
	return {
		title: "Voice and music",
		do: [
			"Ask the voice (who and language) with `video_voices`, then the music with `search_audio` (use the mood of the theme).",
			"Voice answers: man / woman / boy / girl, and the language (English, Hindi, Tamil and the rest in `video_voices`). Boy has no free child voice: say so and offer the closest man voice with a higher pitch.",
			"Music: three suggestions from `search_audio` as options, each with its `get_audio` link, and the credit to keep.",
			"Music volume: ask for a number. Default 15% under the voice. Mention ducking (music drops while the voice speaks).",
			"Give a 2-second voice sample the person can hear: run the `sample` command below with the text 'Hey, I am your speaker.'",
		],
		ask: { question: "Which voice and music?", header: "Audio", multiSelect: true, options: [{ label: "Woman voice", description: "Warm and clear, English" }, { label: "Man voice", description: "Calm narrator, English" }, { label: "Hindi or regional", description: "Pick the language next" }, { label: "No voice", description: "Music and on-screen text only" }], default: "Skip: woman voice, music at 15%" },
		then_ask: ["Music: one of the three suggestions (radio)", "Music volume: 10%, 15%, 25% (radio)"],
		sample: 'edge-tts --voice en-US-JennyNeural --text "Hey, I am your speaker." --write-media sample.mp3   # pip install edge-tts; macOS fallback: say -v Samantha "Hey, I am your speaker."',
		mix: "ffmpeg -i voice.mp3 -i music.mp3 -filter_complex \"[1:a]volume=0.15[m];[m][0:a]sidechaincompress=threshold=0.05:ratio=8[d];[0:a][d]amix=inputs=2:duration=first\" mix.mp3",
		save: "brief.audio = { voice: { id, lang, who }, music: { id, file, credit }, musicVolume }",
	};
}

function stepScript() {
	return {
		title: "Story and script",
		do: [
			"Write the narration scene by scene from the chosen idea's scenes: scene number, on-screen text (max 8 words), narration line (max 18 words), duration in seconds.",
			"Total length must match the idea (usually 20 to 45 seconds). Read it back as a table.",
			"Narration must be in the voice's language. Keep claims factual and from the brand's own site or the library; invent no numbers.",
		],
		ask: { question: "Use this script?", header: "Script", multiSelect: false, options: [{ label: "Confirm", description: "Lock the script" }, { label: "Shorter", description: "Cut about a quarter" }, { label: "Punchier", description: "Rewrite the hook and CTA" }, SKIP], default: "Skip: use the script as written" },
		save: "brief.script = [{ n, on_screen, narration, seconds }]",
	};
}

function stepSkills(brief) {
	const wanted = brief.motion || "";
	const top = ["remotion-dev/skills", "heygen-com/hyperframes"].map((repo) => SKILLS.find((s) => s.repo === repo)).filter(Boolean);
	return {
		title: "Pick the build skill",
		do: [
			"Recommend ONE skill to build the video, with the reason. Default to Remotion (React, precise, best with brand tokens) or Hyperframes (HTML to video, fast) from the options below.",
			"For another need call `video_skills` with a query (captions, UGC, screen demo, product shots) or a category.",
			`If nothing fits, send the person to the full list: ${SKILL_LIST_URL}`,
			"Show the skill with its GitHub link. Do not install it until the preview is confirmed.",
		],
		recommended: top.map((s) => ({ ...s, url: `https://github.com/${s.repo}` })),
		categories: [...new Set(SKILLS.map((s) => s.category))],
		ask: { question: "Build it with which skill?", header: "Skill", multiSelect: false, options: [{ label: "Remotion", description: "React video, uses design tokens, exact control" }, { label: "Hyperframes", description: "HTML composition to video, quick to iterate" }, { label: "Show more", description: "Search the 130+ skill list" }, SKIP], default: wanted ? `Skip: match the motion style (${wanted})` : "Skip: Remotion" },
		save: "brief.skill = { repo, url }",
	};
}

function stepPreview() {
	return {
		title: "Preview (nothing is rendered yet)",
		do: [
			"For each scene make ONE still image from the theme tokens and the scene note (an HTML card in the brand colours and fonts, screenshotted, or the image tool if one is connected). Label each with its scene number.",
			"Make a 3-second demo clip: the first scene's image with a slow push-in, the 2-second voice line 'Hey, I am your speaker.' and the music at the chosen volume.",
			"Show: the stills, the clip, the voice, the music title and credit, and the chosen skill with its link.",
			"Let the person change the theme, voice, music, script or skill here; redo only that part and show the preview again.",
		],
		demo: "ffmpeg -loop 1 -t 3 -i scene1.png -i sample.mp3 -i music.mp3 -filter_complex \"[0:v]zoompan=z='min(zoom+0.0015,1.12)':d=75:s=1080x1920,format=yuv420p[v];[2:a]volume=0.15[m];[1:a][m]amix=inputs=2:duration=first[a]\" -map \"[v]\" -map \"[a]\" -t 3 demo.mp4",
		ask: { question: "Happy with the preview?", header: "Preview", multiSelect: false, options: [{ label: "Confirm", description: "Go to the final step" }, { label: "Change theme", description: "Redo the stills" }, { label: "Change audio", description: "Voice or music" }, { label: "Change skill", description: "Pick another builder" }], default: "none: always wait for a confirm" },
		save: "brief.preview = { stills[], demo }",
	};
}

function stepBuild(brief) {
	const s = brief.skill || {};
	return {
		title: "Generate the video",
		do: [
			"Ask once more: 'Generate the video now?'. Only on a yes continue.",
			`Install or open the chosen skill${s.url ? ` (${s.url})` : ""}. Remotion: \`npx skills add remotion-dev/skills\`. Any other skill: follow its README.`,
			"Give the builder the whole brief: theme tokens, per-scene notes, script with timings, voice file, music file and volume, aspect ratio, and the idea's prompt text from `get`.",
			"Generate the voice with the chosen voice id, mix the music, build the scenes, render to MP4, then show the file path and a thumbnail.",
			`Keep the music credit in the post text. Library: ${SITE_URL}`,
		],
		ask: { question: "Generate the video now?", header: "Generate", multiSelect: false, options: [{ label: "Yes, generate", description: "Render the final MP4" }, { label: "Not yet", description: "Go back to a step" }], default: "none: always wait for a yes" },
		brief_needed: ["concept", "theme", "audio", "script", "skill", "preview"],
	};
}

export async function directorStep({ step, brief = {}, origin }) {
	if (step === "start") {
		return {
			title: "Make a video, step by step",
			rules: RULES,
			steps: STEPS,
			note: OTHER_NOTE,
			brief_shape: { goal: "what the video is for", brand: { name: "", url: "", category: "" }, aspect: "9:16", length_sec: 30 },
			do: ["Ask one short question for what is missing: the product or brand, its website, and what the video is for. Skip anything the person already said.", "Then call `video_step` with step 'concept' and the brief."],
			next: "concept",
		};
	}
	if (!STEPS.includes(step)) throw new Error(`Unknown step "${step}". Use start, ${STEPS.join(", ")}.`);
	const index = step === "concept" ? await loadIndex(origin) : null;
	const make = { concept: () => stepConcept(brief, origin, index), theme: () => stepTheme(brief), audio: stepAudio, script: stepScript, skills: () => stepSkills(brief), preview: stepPreview, build: () => stepBuild(brief) }[step];
	const next = STEPS[STEPS.indexOf(step) + 1] || null;
	return { step, ...make(), rules: RULES, next };
}

export { find };
