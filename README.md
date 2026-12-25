# CHAGEE Atelier + For Business

Clickable local assessment prototype for the two proposed China journeys. Everyday products use illustrative RMB prices; Atelier prices and Corporate quotations remain blank. No live order, reservation, email, contract, delivery or payment is sent or created. State is kept in memory for the current browser session and clears on refresh.

## Open the prototype

- Shared home: http://localhost:4188/
- Atelier landing: http://localhost:4188/?journey=atelier
- Corporate landing: http://localhost:4188/?journey=business

The current preview is running. To reopen another day, run `npm run dev -- --host 0.0.0.0 --port 4188 --strictPort` in this folder. `npm run build` creates the static client in `dist/client` and the template's Sites-ready Worker. No deployment has been performed.

The downloadable ZIP also includes a prebuilt version. After extracting, `node serve-preview.mjs` serves it locally using Node.js alone, with no dependency install or network access. `Start-Preview.ps1` provides the same launcher on Windows. The preview server is bound to the local computer only. Do not use the same port as an already running preview.

## Presentation paths

**Atelier:** Home → Atelier → Find your Atelier → select a sample outlet → choose Plate, Board or optional session → customise → select date/time → review → save demo request → Orders.

**Corporate:** Home → For Business → choose Meeting Tea Box, Office Tea Table or Atelier Team Session → event requirements → review → save demo enquiry → Orders → open request → Plan a similar event.

Use “Use a sample event” to demonstrate the corporate form quickly. Sample details are fictional and may be edited. Weekly/monthly choices are requests for recurring arrangements; they do not activate subscriptions. The fulfilment outlet remains unassigned until reviewed. The requested time is not a guaranteed delivery or confirmed table.

English/Chinese switching works in the header. Device picker supports iPhone and Pixel 10. Menu categories, outlet search, session eligibility, preferences, quantities, form validation, request filtering and reuse are interactive.

## Source references and what they establish

1. **China mini-programme screen captures, 28 December 2023** — [FoodTalks / China Beverage News](https://www.foodtalks.cn/news/50644). Screens explicitly attributed to CHAGEE's mini-programme. Captured images are in `references/china-home-menu-2023.jpg`, `china-customisation-2023.jpg` and `china-order-status-2023.jpg`. Primary visual target for the traditional China ordering pattern: cream/navy campaign art, large ordering entries, white menu, pale category rail, product thumbnails, specification options and red actions. This is an archived interface, not proof of the exact current China screen.
2. **Official international app screenshots, accessed 25 December 2026** — [CHAGEE App Store listing, TEA EXPLORER PTE. LTD.](https://apps.apple.com/sg/app/chagee/id6502439682). Supports the white/cream surfaces, product campaign imagery, red brand icon, pickup/delivery shortcuts and four-tab Home/Menu/Orders/Me shell. These screenshots concern the international app, not a claim that China has identical screens. Brand icon was obtained from this listing without redrawing it. Captured references are in `references/official-sg-home-2026.webp` and `official-sg-membership-2026.webp`.
3. **China service capability context** — [CHAGEE China privacy policy](https://h5-cn.chagee.com/agreement?type=0). Describes ordering, order management, invoicing and reservation/group-order contexts. This supports existing capability context only. It does not establish that the proposed Atelier or managed recurring corporate service already exists.
4. **International ordering help** — [CHAGEE Singapore help centre](https://chageesingapore.zendesk.com/hc/en-us/articles/14588900562447-How-do-I-place-an-order-on-the-CHAGEE-APP). Supporting description of store selection and ordering; not a China visual reference.

The requested Google search was inspected and used to locate the official listing. AI search summaries and unrelated fan mockups were not treated as source visual truth. Tencent's public retail case-study PDF was identified but could not be captured reliably, so it is not relied on for visual-fidelity claims.

## Existing versus proposed

Existing foundations: CHAGEE branding, tea/selected-store Geelato platform, digital ordering patterns, outlet selection and order records. Traditional visual language is retained; the added journeys, package configuration and corporate service states are proposed.

Proposed offerings match the approved deck:

- **Tea Pairing Plate:** one tea-infused waffle, one Geelato tasting portion, one selected tea.
- **Tea Discovery Board for Two:** one sharing waffle, two Geelato tasting portions, two selected teas.
- **Tea to Dessert Session:** optional 30-minute guided tasting and waffle-finishing concept.
- **Meeting Tea Box:** selected tea, sweet/savoury bites, individual packaging and scheduled handover.
- **Office Tea Table:** attendee-matched tea, shared refreshments, a delivery window, separately agreed setup.
- **Atelier Team Session:** hosted at a suitable outlet, with agreed menu, headcount, time and service.

Recipes, flavour choices, serving specifications, supplier arrangements, capacities and availability are illustrative proposal details. Shanghai district names are sample catchments, not confirmed participating stores or a new rollout decision. Form default headcount and available dates/times are demonstration data, not demand evidence. Limits on quantities are UI demo limits, not CHAGEE operating standards.

The new food images are generated photographic concept assets, not official product photographs. Prompts/provenance for the Atelier pairings are stored with the assets. No real user data, analytics, authentication, payment, API integration or live availability has been added.

## Files and checks

- App-specific implementation: `src/Prototype.tsx`, `src/prototype.css`.
- Reference captures: `references/`.
- Screen captures and comparisons: `qa/`.
- Design review: `design-qa.md`.
- Runtime integrity: `npm run check:runtime`.
- Production compile: `npm run build`.
- Hosting package checks: `npm run test:sites`.

The supplied mobile runtime is preserved, including both device frames, live status bar, simulated keyboard and home/navigation indicators.

## Usability refinement

The current version retains the approved colours, layout and imagery, with 44px option/quantity/header targets, a clearer official-icon lockup that returns home, explicit Customise actions, three-step journey progress, a fixed Plan visit action, field-specific corporate validation, keyboard-safe error guidance, session-outlet recovery and more informative saved requests. Prices remain blank. See design-qa.md and deliverables/CHAGEE-Refined-Interactions.jpg for the checked changes.



## Latest version — supplied Singapore app references, China scope

The eight screenshots supplied by the user are now the visual source of truth (`references/user-sg-2026`). Home, Menu, Orders and Me follow that app structure. Pickup/Delivery and the four utility shortcuts are preserved, with Atelier/Corporate immediately beneath them. The Menu has Pickup, Delivery, Atelier and Corporate service tabs. History filters include both proposed services. Me retains the supplied membership/rewards/account layout, with fictional China account details.

Source screenshot artwork is used directly for illustrated buttons, utilities, navigation/product assets and membership visuals. The warm-brown Home campaign was adapted with built-in image_gen; its full prompt and provenance are in `public/assets/sg-reference/china-campaign-provenance.md`. It is concept artwork, not a claim about a live China promotion. Other artwork provenance remains as previously recorded.

China locations, catalogue, membership values and history are illustrative. Prices remain blank. Standard pickup/delivery, Atelier visits and corporate enquiries create local demo records only. Auxiliary rewards/settings actions display concept information. No live service, payment, personal account or backend is connected.

Current handoff files:
- `deliverables/CHAGEE-China-App-Prototype.zip` — portable prebuilt preview and editable source.
- `deliverables/CHAGEE-China-App-Mockups.pdf` — six screen previews.
- `deliverables/CHAGEE-China-App-Overview.jpg` — contact sheet.
- `design-qa.md` — source comparisons, interactions checked and limitations.

The generic CHAGEE-App-Prototype.zip/PDF/overview filenames are also updated to this version. The local dev preview remains http://localhost:4188/.


## Complete ordering-journey refinement

Atelier and Corporate now use the same app-style typography, flat sections, navy actions, selection feedback and summaries throughout details, forms, reviews, confirmations and saved-request details. The full approved offering contents and blank prices remain. Corporate package changes preserve filled event details; saved request specifications include the chosen preferences. These proposed checkout screens extend the supplied reference app's visual language and are not represented as official live screens.

The screen PDF now has six pages with eighteen views of the shell and both journeys. `deliverables/CHAGEE-Ordering-Journeys.jpg` provides a compact six-screen overview. The source ZIP and generic aliases have been updated. Detailed comparison and interaction evidence is in `qa/journey-consistency/` and `design-qa.md`.

### Homepage cleanup

Atelier/Corporate sit directly under Pickup/Delivery. Three lower banners and the membership counters are display-only. The four utility buttons show a demo-unavailable panel. CHA Master opens Me; redundant QR shortcut removed. Cakes & Pastries is restored as an outlet-dependent menu category; individual bakery SKUs and prices are not supplied in this demo. See qa/home-cleanup for comparison and verification captures.

### Menu refinement

Bottom Menu always resets to Pickup. Direct service shortcuts retain their chosen service. Milk Tea and Brewed Tea each have three sample selections. Additional brewed variants are illustrative, reuse the supplied serving photo, and are not a verified China menu. Geelato and Cakes & Pastries link to the unchanged sample outlet selector through Explore Outlets. All prices remain blank. QA evidence: qa/menu-cleanup.

### Latest everyday catalogue and delivery update

This supersedes previous blanket blank-price notes: everyday milk tea, brewed tea, Cake, Bakery and Merchandise now display sample RMB prices, as requested. Atelier and Corporate prices remain blank. See `references/sample-china-prices.md` for evidence and the distinction between observed price bands and illustrative amounts. The Singapore assortment is visual/demo content, not a verified China SKU list. The six fully visible bakery items are included; no partially hidden seventh product was reconstructed.

Delivery from Home or the service tab first opens Select Delivery Address. A fictional China sample replaces the user's private Singapore details. Address selection, addition and editing remain in-memory demo actions. Product quantities calculate sample item subtotals, including saved records; delivery fees are excluded. The source address screenshot is not copied into the project or archive. Geelato continues to link to sample participating outlets.

QA captures and comparisons are in `qa/catalogue-delivery`. No payment, public deployment or backend was added.

### Final Cake / Geelato polish

Smaller centred Cake/Geelato icons; Geelato now follows Cake and precedes Merchandise. Its section is text-only, with Selected Outlets, Not available for pickup and Explore Outlets. QA evidence: qa/geelato-polish. Delivery and tea customisations are unchanged.

### Atelier refinement

Atelier now uses Pickup-style product rows, compact product introductions and fixed next/review/save actions. Existing pairings and guided experience are preserved; prices remain blank. Review edits return directly to review, and outlet changes return to the current ordering step. Guided sessions count guests and filter suitable sample outlets. English/Chinese, iPhone/Pixel, validation, saving and edit continuity were checked. Corporate awaits its separate refinement.

Evidence: `qa/atelier-refinement`; preview: `deliverables/CHAGEE-Atelier-Journey.jpg`.

### Corporate refinement

Corporate now follows the compact Pickup/Delivery/Atelier style. All packages is the default view, with the three existing filters retained. Meeting Tea Box, Office Tea Table and Atelier Team Session keep their existing inclusions and blank prices. Package introductions are compact; the event form is grouped in flat sections with fixed Review/Save actions. Package changes preserve data and return to the calling screen; event/contact edits return to review. Header location is an illustrative service area, not a confirmed fulfilment outlet. Saving creates only an in-memory demo enquiry.

QA: `qa/corporate-refinement`; preview: `deliverables/CHAGEE-Corporate-Journey.jpg`. English/Chinese, iPhone/Pixel, validation, package changes, edits, saving and saved details were checked. Pickup and Atelier retain their approved layouts.


### Unified order history

All four services now share history cards and sectioned details, with accurate service labels, quantities and unconfirmed proposed-service status. Sample Atelier/Corporate requests are included for immediate review; their totals and quotations remain blank. New everyday orders save the current creation date and fictional delivery-address/contact snapshot. History filters stay selected on return. See `deliverables/CHAGEE-Order-History.jpg` and `qa/history-refinement/`. All records remain in-memory demonstrations and clear on refresh.

### Me page cleanup

The reference membership layout remains, with tighter proportions, complete reward labels and fictional China details. My Orders and language switching work. View Rewards opens a read-only sample benefits panel with the displayed membership, balances and four example benefit types. The membership card, balance tiles, gift banner and individual reward icons are informational, with no placeholder pop-ups. Settings, notifications, membership QR and Help Centre retain the short unavailable notice; Home utilities share that notice. There is no redemption or live rewards account. Developer-only links are removed; refreshing resets the local demonstration. See `deliverables/CHAGEE-Me-Page.jpg`, `qa/me-refinement/` and the latest `qa/me-benefits/`.

### Final app walkthrough

Checked Home, all everyday categories, Pickup, Delivery address add/edit, Atelier booking/edit/save, Corporate validation/package changes/edit/save, history and Me in the local browser. Fixed Pickup selection not carrying into the header/record, isolated it from Atelier, and corrected fixed-footer submissions so required-field errors appear on the visible edit form. Added Back to Enquiry during package changes, matched everyday option controls and quantity wording, and routed saved confirmations to the matching history filter. No live service or proposed-service price was added. Evidence: `qa/final-walkthrough/`; overview: `deliverables/CHAGEE-Final-Walkthrough.jpg`.
