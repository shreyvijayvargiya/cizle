# 4. 30-second all-tile ad video revealing an attached image (Three.js)



- Credit: @tanabe_fragm
- Format: any
- You bring: your brief
- Demo video: ../videos/04-30-second-all-tile-ad-video-revealing-an-attache.mp4

## Prompt

````text
Using the attached image as the "final screen", make a 30-second ad video (with sound, mp4) made entirely of tiles.
Build it in the browser (Three.js), export every frame with Chrome, and make the mp4 with ffmpeg.

# Goal
- The viewer watches for 25 seconds thinking it is a video about how tiles are made. In the last few seconds, they realize it was the attached image (an ad)
- The final screen is almost the same as the attached image. The text is legible. The whole screen is tiles (the floor is not shown)

# Specs
- 1920x1080, 30fps, 30 seconds. A single HTML file (Three.js. Installed with npm and bundled into one file with esbuild)
- Build it so that given a time t, the same t always gives exactly the same picture (seek(t))
- Each tile is a separate instance. About 190,000 tiles (576x324) in a 16:9 grid
- Vary position, orientation, thickness, bevel and colour per tile. Grout lines (gaps) are left empty. Draw no lines
- The attached image is used only to take the tiles' colours (do not apply it as a texture)
- About 12 materials (glazed ceramic, slate, mother-of-pearl, white porcelain, terracotta, glass, etc.). Assign them by colour brightness and saturation
- Light is a single hard sun at the upper left. The floor is plaster. In the back, a red carpenter's chalk line comes in out of focus
- Build a depth of field (circular bokeh) yourself in post-processing. The aperture is large at first and small at the end

# Flow (seconds)
0-3　 One dark tile on the floor. The camera is right at floor level
3-10　Starting from [place to start building], tiles fall in a swirl. The first tile -> then the surroundings, increasing in order
10-21 Spreads outward all at once. The camera pulls back and [the picture to show] comes into view
21-24 The whole is visible. The places that will become text stay the same pale colour as their surroundings
24-26 The tiles for the text, logo and button flip over one after another from the left and appear
26-30 Comes to rest in a top-down composition. The cursor clicks [button text], and the button's tiles sink slightly

# Pitfalls (must follow)
- The tiles that will form the text are at first assembled in the surrounding background colour. The background colour is decided by painting it from the outside inward. The text's edge (white outline) is flipped together with it. If you don't follow this, the shape of the text will be visible partway through
- Do not put the top-down camera exactly straight overhead (the orientation rotates 90°). At the place where it stops, bring the motion's momentum to zero (overshoot of the interpolation makes it flip)
- For the final screen, compare it side by side with the original image and match exposure, saturation and colour tone
- If the text is too small to read, increase the number of tiles
- The dark base surface appears only in the cells where a tile has landed

# Sound
- With ElevenLabs sound effects, make the sound of placing a tile, the sound of flipping, and a mouse click (0.5 seconds each). Before making them, tell me how many credits will be consumed
- Line them up and layer them to match the times of tile landings and flips. The farther the camera, the quieter; when the number grows, group them like rain
- Make the flipping clatter from 24-26 seconds the most prominent. Loudness is -16 LUFS

# How to proceed
1. First give the script (the scene second by second) in Japanese, and build only after getting my OK
2. Look at the intermediate frames yourself (the first tile / start of building / pull-back / full view / the moment the text appears / the end) and fix them
3. For export, call seek(t) for 30fps worth of frames with Chrome (puppeteer-core) and stream the png files into ffmpeg
4. Deliver the mp4 (high quality and a share-friendly version) and the images you checked

# Input
- End frame: [attached]
- Place to start building: [e.g.: a person's eye]
- Picture to show when pulled back: [e.g.: a smiling woman]
- Button text: [e.g.: Try it free here]
````
