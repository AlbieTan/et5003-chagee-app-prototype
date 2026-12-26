# Atelier and Corporate service emblems

Created with the built-in image-generation tool for the ET5003 CHAGEE China student concept. These are proposed service identities, not official CHAGEE logos.

- `atelier.png`: transparent PNG master; tea cup, waffle and Geelato.
- `corporate.png`: transparent PNG master; shared tea and refreshments on a tray.
- `new-badge.svg`: separate NEW capsule matching the homepage overlay.

For slides, insert the PNG at its original aspect ratio. Use a white or warm ivory background and put the service name beneath the illustration. Add the NEW capsule at the upper-right if required. Keep the label and capsule separate from the illustration so they can be resized independently. Use both emblems at equal dimensions. Do not stretch, recolour or add heavy effects.

## Generation prompts

### Atelier

Use case: logo-design. Create ONE original text-free illustrated service emblem for the proposed CHAGEE Atelier service. The attached app screenshot is STYLE REFERENCE ONLY: closely match the illustrated PICKUP and DELIVERY cup icons in the middle of the screenshot (fine warm cocoa outlines, muted blush porcelain, sage tea leaves, restrained powder-blue accent, softly textured ivory circular wash, nostalgic botanical tea illustration). Do not recreate the screenshot or its other content. Subject: an elegant blush-pink Chinese tea cup on a saucer at the back, a small golden waffle with a clear simple lattice at the front, and one small pale cream Geelato scoop in a petite dessert dish, with one restrained tea-leaf sprig. These should read as a single cohesive tea-and-dessert emblem, not three unrelated floating objects. Keep objects large, recognisable and uncluttered when reduced to 80px in an app, with the same delicacy and visual weight as the reference Pickup/Delivery illustrations. Square 1024x1024 canvas, the composition centered and occupying about 85% of the canvas, equal breathing room on all sides. Very pale ivory circular watercolor wash behind the objects, outside that wash genuinely transparent alpha. Flat editorial line illustration, subtle paper texture, no photorealism, no 3D, no glossy badge, no thick black strokes, no heavy shadow. No text, letters, logos, wordmark, labels, people, extra ornaments or watermark. This is a student concept asset, not an official CHAGEE logo.

Reference: supplied Singapore Home screenshot (`public/assets/sg-reference/1-Photo-1.jpg`).

### Corporate

Use case: logo-design. Generate ONE original text-free illustrated service emblem for the proposed CHAGEE Corporate workplace refreshments service, as a matching companion to the Atelier emblem in reference image 1. Image 1 is the style/scale/palette reference; image 2 is the original app context showing illustrated PICKUP and DELIVERY icons. Do not reproduce a screenshot or the Atelier subject. Subject: one elegant shallow serving tray holding two graceful small Chinese tea cups (one dusty powder-blue and one muted blush pink) and a tiny plate of two neat bite-size pastries, with a restrained sage tea-leaf sprig. The two cups together should communicate sharing tea with a team; no office buildings, briefcases, people or literal corporate charts. A cohesive tea-refreshment arrangement, clear and uncluttered when reduced to 80px. Match reference 1's fine warm cocoa outlines, flat nostalgic botanical editorial illustration, quiet hand-tinted porcelain, restrained muted colours, subtle paper texture, pale ivory circular watercolor wash. Corporate should be slightly more powder-blue-led while Atelier is blush-led. Square 1024x1024 canvas, centered composition occupying about 85%, equal outer margins, single emblem only. Outside the soft ivory circle, genuinely transparent alpha background, not an opaque white square. No text, letters, wordmarks, labels, brand logo, watermark, 3D, photorealism, black outlines or drop shadow. Student proposal identity, not an official CHAGEE logo.

References: generated Atelier emblem and the supplied Singapore Home screenshot.

## App implementation

Both emblems appear on the Home service row below Pickup/Delivery. NEW tags and bilingual service labels are HTML/CSS, outside the image. Existing service actions are preserved. The SVG capsule is a code-native interface asset rather than a generated image.
