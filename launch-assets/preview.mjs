// node preview.mjs : builds preview-*.html with the images inside, for reading (not for publishing)
import { readFileSync, writeFileSync } from "node:fs";
import { marked } from "../site/node_modules/marked/lib/marked.esm.js";
for (const [src, out] of [["article-medium-devto-hashnode.md", "preview-medium.html"], ["article-x.md", "preview-x.html"]]) {
	const html = marked.parse(readFileSync(src, "utf8")).replace(/src="(images\/[^"]+)"/g, (_, p) => `src="data:image/${p.endsWith(".gif") ? "gif" : "png"};base64,${readFileSync(p).toString("base64")}"`);
	writeFileSync(out, `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Preview</title><style>body{font:19px/1.65 Georgia,serif;color:#222;background:#fff;max-width:720px;margin:40px auto;padding:0 20px}h1,h2{font-family:Helvetica,Arial,sans-serif;line-height:1.2;letter-spacing:-.02em}h1{font-size:40px}h2{margin-top:48px}img{width:100%;border-radius:10px;margin:8px 0}pre{background:#f4f4f4;padding:16px;border-radius:8px;overflow:auto;font-size:14px}code{font-family:Menlo,monospace;font-size:.85em}table{border-collapse:collapse;width:100%;font-size:15px}td,th{border:1px solid #ddd;padding:8px;text-align:left}a{color:#c2410c}</style>${html}`);
	console.log(out);
}
