# Mobile Prototype Agent Guide

## CHAGEE project brief

Preserve CHAGEE's traditional China/international visual patterns captured in `references/`. China is the business scope. Build the proposed Atelier and corporate journeys together, with English/Chinese switching. Keep all prices and totals blank until the teammate supplies approved financials. Package names and contents must match the approved presentation; existing cakes/tea operations are not replaced. Clearly distinguish proposed packages, generated concept photos, sample outlets and demo requests from official live CHAGEE services. Do not add a backend, live order/payment integration or public deployment without a user request. Read `README.md` for the source register and demo boundaries.

## Prototype Instructions

In ChatGPT Work Mode, run `sites-preview start "$PWD"`, open `http://terminal.local:4173/` in the cloud browser, and verify the rendered app and its primary interactions. Keep that preview open and tell the user to inspect it in the cloud browser; do not present the local URL as a user-facing chat link. In Codex Desktop, run the local server yourself, open the preview in the in-app browser, and provide the clickable local URL. Do not deploy to Sites unless the user explicitly asks to share, publish, or deploy. Do not give the user server-start instructions when you can run it.

Before planning or implementing any mobile-app change, read this `AGENTS.md` in full. It is the source of truth for the template's runtime and component guidance.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

## Editing Boundary

- Build app-specific UI in `src/Prototype.tsx` and `src/prototype.css`.
- Treat `src/App.tsx`, `src/main.tsx`, `src/styles.css`, `src/mobile/`, `public/assets/iphone/`, `public/assets/android/`, `public/assets/status/`, `vite.config.ts`, `worker/index.js`, and `scripts/prepare-sites-build.mjs` as protected runtime files. Do not edit, replace, remove, or recreate them unless the user explicitly asks to change the mobile runtime itself. For an explicit runtime change, update the affected lock hashes only after verifying the new runtime behavior.
- Run `npm run check:runtime` before preview or handoff. If it fails, restore the protected runtime instead of weakening or bypassing the check.
- `npm run build` preserves the mobile runtime and prepares the static Cloudflare Worker output required by Sites. Before a Sites handoff, confirm `dist/client/index.html`, `dist/server/index.js`, `dist/.openai/hosting.json`, and source `.openai/hosting.json` exist, then run `npm run test:sites`. Do not replace this project with a Vinext starter.

## Runtime Contract

- Preserve the mobile device runtime unless the user's task explicitly asks otherwise. Do not replace it with a standalone page. Visual fidelity applies to app-owned content inside the device screen, not to template-owned device chrome.
- Keep `App` composed around `PhoneFrame` -> `KeyboardProvider`, with `StatusBar`, app content, `HomeIndicator`, and `KeyboardDock` mounted inside the phone frame. `StatusBar` and the iOS home indicator are overlaid device chrome. When the Android keyboard is closed, the app viewport reserves the protected navigation-bar region instead of painting behind it. When the Android keyboard is open, preserve the current full-screen keyboard layout: its asset includes the IME navigation strip and the separate black navigation bar is hidden. iOS screens continue to paint behind the home-indicator area and own their safe-area content padding.
- Preserve the `iPhone` / `Pixel 10` device picker and both calibrated device presets. The Pixel screen is `427 x 952`; its `32 x 32` camera circle and `public/assets/android/navigation-bar.svg` bottom navigation bar are protected device chrome, not app content.
- Preserve the device picker's intentionally lightweight Codex styling in the top-right corner: its trigger wrapper is borderless and transparent, its trigger sizes to content, and its right-aligned menu uses the compact 3px inset plus the specified hairline and elevation shadow layers. Keep the prototype root and default app screen white.
- Preserve `StatusBar` as live device chrome, including its platform-specific typography, source status-icon assets, and spacing. Pixel 10 uses Roboto, Android indicators, and 32px top, left, and right padding. iPhone uses its iOS indicators, system typography, and calibrated spacing. Do not hardcode screenshot times like `9:41` into the status bar, replace its real-time clock, or move status bar content into app markup unless the user explicitly asks for a fixed/mock device time.
- `PhoneFrame` owns the calibrated device frame, screen portal, device picker, camera cutout, and custom cursor. Keep device assets in `public/assets/iphone/` and `public/assets/android/`; if an asset fails to load, repair the asset path or restore the asset instead of removing the frame, keyboard, or image render.
- Use `MobileScroll` directly for simple single-screen prototypes. Use `FlowStack` for conventional multi-screen flows whose routes can own their fixed header and footer; when using it, define each route as a `FlowScreen`: `{ id, header?, headerHeight?, footer?, footerHeight?, render }`, and use `flow.push(screen)`, `flow.pop()`, and `flow.replace(screen)` from `FlowStack` render callbacks or `useFlow()` instead of introducing another router.
- Use `Carousel` for a carousel, horizontal rail, swipeable cards, image or media strip, horizontally scrollable cards, chip rail, or other horizontal collection.
- For a layered app shell—such as a persistent composer, independently presented sheet, pushed/peek sidebar, or app-wide transition—compose directly in `Prototype.tsx` rather than forcing it through `FlowStack`. Keep app-owned fixed chrome as sibling layers outside `MobileScroll`.
- When using `FlowScreen`, put route-owned fixed headers or footers in `FlowScreen.header` or `FlowScreen.footer`. Set `headerHeight` to the visible app-toolbar height; `FlowStack` adds the device's top safe-area/status-bar inset automatically. Do not include `StatusBar` or its height in the header. Set `footerHeight` to the full app-footer height. `FlowScreen.footer` is an overlay, not reserved layout space; screens using it must add their own bottom content padding such as `padding-bottom: calc(var(--flow-footer-height) + var(--mobile-safe-area-height) + 24px)` so final content can scroll above the footer while still painting behind it.
- Render only scrollable content inside `MobileScroll`; it is for content that should move with scroll and rubber-band overscroll. Keep app-owned headers, nav bars, tabs, composers, and overlays outside it. This keeps scroll physics, safe areas, keyboard insets, scrollbars, and drag click suppression active without letting content paint under fixed chrome.
- Buttons, links, cards, and images inside `MobileScroll` should still allow drag scrolling when the pointer moves beyond tap slop. Use `data-scroll-drag="ignore"` only for rare controls that must own the drag gesture themselves.
- Do not add `var(--keyboard-height)` to ordinary screen/content padding inside `MobileScroll`; the scroll viewport already shrinks above the simulated keyboard. For custom fixed composers, search bars, or toast chrome, use `useKeyboardInsets().bottomInset`. It is relative to the app viewport: Android returns `0` while the closed-keyboard viewport already reserves navigation, then returns the keyboard height while open; iOS continues to clear the home indicator while closed and ride directly above the keyboard while open. Do not pin custom bottom chrome to `bottom: 0` or only `keyboardHeight`.
- Use `KeyboardInput`, `KeyboardTextarea`, or `MobileTextField` for every text-entry control. A raw `input` or `textarea` disconnects focus, keyboard animation, safe-area insets, and attached surfaces.
- Use `BottomSheet` for phone-scoped sheets. Its props are `open`, `onOpenChange`, `title`, optional `description`, optional `snap`, and `children`; it renders through the phone screen portal and dismisses the keyboard before opening.

## Horizontal Carousels

- Use `Carousel` for horizontally draggable cards, images, media, chips, or other horizontal collections. Do not recreate these with `overflow-x`, custom pointer handlers, or a generic div.
- `Carousel` can be nested directly inside `MobileScroll`. It owns horizontal gestures and automatically yields vertical gestures to the parent.
- Never put `data-scroll-drag="ignore"` on or around a `Carousel`; doing so prevents vertical parent scrolling when a gesture begins inside it.
- Do not add CSS scroll snapping to `Carousel`; its runtime owns momentum and release motion.
- Use `data-scroll-drag="ignore"` only when a control must prevent parent scrolling in every drag direction.

See `src/mobile/COMPONENTS.md` for the full component and gesture contract.

## Keyboard Rule

The simulated keyboard is a separate top-layer component. Before presenting anything that behaves like iOS navigation or modal UI, dismiss it first.

Call `keyboard.hide()` before:

- pushing, popping, or replacing FlowStack routes
- opening bottom sheets, action sheets, dialogs, menus, or navigation sheets
- starting transitions where the destination should not inherit text-input focus

`FlowStack` already hides the keyboard for `push`, `pop`, and `replace`. `BottomSheet` already hides it before opening. If you add new modal/sheet/navigation primitives, follow the same rule.

When a composer, search surface, or other keyboard-attached component closes, call `keyboard.hide()` in the same event before changing that component's open state. Position attached surfaces from `useKeyboardInsets()` rather than a separate timer or visibility flag so both dismiss together.

When any text-entry control loses focus, dismiss the simulated keyboard. If the control is custom or does not use the runtime's keyboard-aware fields, handle its blur event and call `keyboard.hide()` explicitly. Keep the keyboard open only when focus is moving directly to another text-entry control that should share the same keyboard session.

## Interaction Rules

- Do not trigger buttons or inputs after a pointer has become a drag. Preserve the drag suppression behavior in `MobileScroll`.
- Do not allow native browser image/file dragging inside the phone frame. Preserve the phone-level `dragstart` suppression and non-draggable image styles so scroll drags that begin on images still scroll the prototype.
- Use `KeyboardInput`, `KeyboardTextarea`, or `MobileTextField` for text entry so the simulated keyboard and safe-area insets stay connected.
- Fixed phone chrome should not animate with pushed screens. Screen content can animate; the status bar, camera cutout, and preview chrome should stay put.
- Keep the keyboard below the home indicator/safe area layer in z-index, and above ordinary app UI while visible.
- Keep the home indicator as the topmost safe-area layer in the z-index above everything else in the prototype.

## User refinement preferences

Preserve the approved colour scheme, layout and concept photography. Refine controls, official-logo presentation and interactions for easier use: 44px targets, specific action labels, visible selection feedback, field-level errors and clear progress. Prices remain blank.

## Latest source-of-truth update

The eight user-supplied Singapore screenshots in references/user-sg-2026 are the current visual target. Match their Home, four-item bottom navigation, category-rail menu, history and membership-page structure. Localise locations/account phone examples to China. Add Atelier and Corporate beneath the four Home utility shortcuts and as top service tabs alongside Pickup/Delivery. Keep original detailed proposed journeys reachable. Use authentic screenshot asset regions for illustration/brand/icon fidelity; no cloned device chrome. Prices blank; account values and history are illustrative. The Me page follows the supplied layout instead of the earlier simplified profile.


## Ordering journey consistency

Apply the supplied app's compact sans-serif typography, flat white sections on light grey, navy rectangular actions, red selection accents, labelled controls and simple order summaries throughout Atelier and Corporate details/forms/reviews/confirmations. Avoid editorial/poetic large serif headings in checkout. Preserve all offerings, blank prices, validation and local-only requests. Existing screenshots do not depict these proposed checkout pages; they are extensions of the supplied app design language, not claims of official CHAGEE screens.

## Homepage interaction scope

Keep the approved Home design. Atelier and Corporate sit directly below Pickup/Delivery, before the four utilities. Home banners and Tea Leaves/Vouchers are noninteractive; only CHA Master opens Me from the membership area. Remove the code/Me shortcut beside CN. Story, Refer Friends, Store Location and Calorie Calculator each show a short demo-unavailable sheet, with no navigation. Preserve the Cakes & Pastries category beside normal tea ordering, with honest outlet-dependent availability rather than a Geelato image.

## Menu refinement

Tapping the bottom Menu navigation always opens a fresh Pickup menu, even from another service or while already in Menu. Direct Home service shortcuts retain their chosen service. Keep Special Deals and outlet selection layout unchanged. Show three Fresh Milk Tea and three Brewed Tea demo selections. Additional brewed variants are illustrative menu data, not verified China SKUs, and reuse the provided serving photo. Geelato and Cakes & Pastries are clean discovery sections with Explore Outlets linking to the existing sample outlet selector, not to Atelier. Prices stay blank.

## Latest catalogue and delivery update — overrides earlier blank-price/category notes

User now authorises sample RMB prices for everyday tea, Cake, Bakery and Merchandise. Keep proposed Atelier/Corporate prices blank until costed. Cake, Bakery and Merchandise are separate menu categories using the latest supplied Singapore screenshots as visual and product-content references. International products/partnerships and sample RMB prices must not be presented as verified mainland China availability/prices. Sample prices apply consistently to menu, quantity subtotal and saved records; totals exclude delivery charges. Do not invent partially hidden product names. Geelato remains Explore Outlets.

Selecting Delivery from Home or the menu service tab first opens the screenshot-led Select Delivery Address page. Use fictional China details; do not copy the user's private Singapore address/contact screenshot into public assets, source code or packaged deliverables. Preserve the protected phone runtime. Address selection/edit/add are local demo interactions. The homepage and other approved layouts remain unchanged.

## Final everyday-menu polish

The approved everyday category order is Special Deals, Fresh Milk Tea, Brewed Tea, Bakery, Cake, Geelato, Merchandise. Cake and Geelato rail icons are smaller (19px) and centred; use the complete cake icon crop from the supplied Bakery screenshot. Geelato is text-only discovery with Selected Outlets, a Not available for pickup disclaimer and Explore Outlets. No Geelato product image or add-to-order button. Keep Delivery, temperature/sweetness controls and Atelier/Corporate journeys unchanged until separately requested.

## Atelier ordering refinement

Match the approved Pickup/Delivery product-row language: compact square food photo, title, inclusions, blank price and navy plus control. Keep the existing two pairings and one guided experience; no new prices or offerings. Product customisation uses a compact summary rather than a full-width hero. Use flat white sections, existing option controls, fixed navy next/review/save actions, and clear demo/confirmation wording. Review edits return directly to review with choices/date/time preserved. Changing outlets within a step returns to that step. Session quantity means guests; pairing quantity means pairings. Keep Atelier styling scoped; Corporate follows its own refinement section below.

## Corporate ordering refinement

Corporate now matches the approved compact Pickup/Delivery/Atelier language. Keep the three existing packages and all their inclusions: Meeting Tea Box, Office Tea Table and Atelier Team Session. Prices stay blank. Show an All packages view plus existing filters; use square thumbnails, navy plus controls and compact package summaries. Corporate header is a noninteractive demo service-area label, not a promised fulfilment outlet. Keep all enquiry fields and validation; group them in flat sections with fixed Review/Save actions. Package changes return to the calling form/review and preserve data. Editing event/contact details returns directly to review. Preserve local-demo confirmations, proposal labels and capacity/dietary/delivery confirmation requirements; no live enquiries, payments, contracts or automatic allocations.


## Shared order history

Keep Pickup, Delivery, Atelier and Corporate history in the same native card/detail language, with fixed All/Pickup/Delivery/Atelier/Corporate filters and retained filter on return. Label Atelier visits and Corporate enquiries unconfirmed; a local save does not create a confirmed booking or send an enquiry. Show pairings for dine-in, guests for guided sessions, and attendees for corporate. Retain all preferences, inclusions, event/contact/dietary/invoice/notes/frequency fields. Everyday prices use saved sample subtotals; Atelier and Corporate totals/quotes stay blank. New everyday records use actual creation date and an immutable fictional delivery-address/contact snapshot. Request plan actions prefill for review; everyday Browse Menu opens the correct service (Delivery first selects an address). Include clearly-labelled sample records for all four services. Preserve other approved screens and the protected runtime.

## Me page and auxiliary actions

Preserve the supplied reference's profile, black/gold CHA Master card, four reward icons, Tea Leaves/Vouchers tiles and gift banner. Use fictional China account data and compact reference proportions. Keep My Orders and English/Chinese switching active. View Rewards opens one read-only sample benefits panel showing CHA Master, 151 sample cups, 3630 Tea Leaves, 0 vouchers and the four illustrated benefit types; no live eligibility, redemption rules or thresholds. Membership card, balance tiles, gift banner and individual reward previews are informational divs, not buttons, and do not open pop-ups. Only settings, notifications, membership code and Help Centre use the short Feature unavailable notice. Home utility notices keep that same component; other Home controls stay as approved. Remove developer-only Design references and Reset demo requests links from the customer-facing Me page. Do not add Singapore-only partner club claims to the China concept. Retain the original membership artwork as reference/demo artwork rather than live rewards eligibility. Proposed-service prices remain blank.

## Illustrated homepage service identities

Atelier and Corporate use the refined v2 transparent PNG emblems in public/assets/brand/service-emblems/, with flatter fills, simplified forms and consistent dark contours matched to the supplied Pickup/Delivery illustrations. Atelier depicts tea, a waffle and Geelato; Corporate depicts shared tea and refreshments. Use ATELIER and CORPORATE in full capitals without subtitles (retain the Chinese Corporate label when switching language). Match Pickup/Delivery's 17px brown labels and compact 120px art boxes. Reuse the actual Delivery NEW badge through SourceCrop, not an approximate CSS capsule. The second row has the same 54px short centre divider as the first row; never a full-height border. Keep the four utility shortcuts below. Treat these as proposed academic service identities, not official CHAGEE logos. Preserve existing navigation, offerings and blank proposed-service prices. The PNG masters are also intended for the team's slides.

## Proposed-service menu category glyphs

Only Atelier Pairings/Tea session and Corporate Meetings/Office tea/Team sessions use MenuCategoryGlyph, a coordinated native SVG family with fine navy strokes and a small C on the tea vessel or box. Pairings combines tea and a waffle; Tea session uses a gaiwan and tea leaves; Meetings uses a handled tea box; Office tea uses a two-cup tray; Team sessions uses people around a tea table. Keep the labels, layout, selection rules, corporate All packages icon, everyday categories and Home artwork unchanged.

## Final walkthrough safeguards

Pickup selection is independent of Atelier selection and must appear in the Pickup header and saved record. Geelato outlet discovery must not change either selection. Each FlowScreen owns a unique form ID shared through RouteFormContext with its fixed footer; never bind footer actions to a repeated static form ID because earlier screens remain mounted. Address field IDs use their screen form ID too. Corporate package changes include Back to Enquiry, preserve data and return to the caller. Saved Atelier/Corporate confirmation Back and View Order History open their matching history filter rather than a previously submitted form. Atelier quantity summaries use pairing/guest units without an extra multiplication sign. Everyday choice/quantity controls follow the approved navy/red journey language. Keep the current approved Home, Me, offerings, assets and blank proposed-service prices.

## Corporate food and packaging scope

Meeting Tea Box uses corporate-meeting-box.png, showing individual attendee packs with tea, cake and a cookie. Office Tea Table uses corporate-office-table.png, showing shared platters of cakes, cookies and matcha tarts. Match the cake/bakery reference assortment; no sandwiches, savoury dishes or expanded meal offering. Corporate copy says cakes and baked goods in both languages. All package imagery is read from packages[id].image, including menus, detail/form/review summaries, confirmations, history and saved record details. Corporate Home/entry imagery uses the shared table. Atelier Team Session retains its existing tea-and-waffle concept image. Prices remain blank; generated photos are illustrative, not evidence of actual China SKU availability or approved packaging.

## Isolated presentation guide

Only the exact /atelier-demo and /corporate-demo paths (with an optional trailing slash) may render their respective Home coachmarks and target highlights. The main / demo, existing query-based journey entries and all other paths must stay unchanged. The Atelier guide points to the actual ATELIER shortcut and asks visitors to choose Tea Discovery Board for Two. The user-authorised Corporate guide points to CORPORATE and asks visitors to choose Meeting Tea Box; its arrow and highlight align to the right-hand shortcut. Close or choose any service to dismiss the current guide. Each uses its own slug-specific sessionStorage key, with the existing Atelier key preserved; dismissing one must not dismiss the other. Keep navigation manual, the Home layout intact, and proposed-service prices blank. Vercel rewrites serve index.html for these two paths only. Do not enable presentation guides globally.
