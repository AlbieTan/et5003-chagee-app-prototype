# CHAGEE Atelier & Corporate Prototype

A student consulting project and interactive prototype exploring two proposed additions to CHAGEE's China customer experience: tea-and-dessert visits at selected outlets, and coordinated refreshments for businesses. Both sit alongside the familiar Pickup, Delivery, Orders and Me journeys.

[Explore the live demo](https://et5003-chagee-app-prototype.vercel.app) · [Guided Atelier demo](https://et5003-chagee-app-prototype.vercel.app/atelier-demo) · [Guided Corporate demo](https://et5003-chagee-app-prototype.vercel.app/corporate-demo) · [Demo walkthrough](#try-the-demo)

Independent academic project for NTU's ET5003 module. This project is not commissioned, endorsed or operated by CHAGEE.

**Status:** Working interactive prototype, published on Vercel. Atelier prices and Corporate quotations are intentionally blank.

[My contribution](#my-contribution) · [Why extend the existing app](#design-decisions)

## Project focus

The prototype supports the group's opportunity case and business proposal for CHAGEE China. It makes the proposed customer journeys tangible: how someone could discover a tea-and-dessert pairing, plan an outlet visit, or specify refreshments for a workplace event.

The concept explores whether existing outlets could serve additional consumption occasions. More spending per visit, recurring corporate demand and improved use of store capacity are proposed business outcomes, not measured results from this demo.

## My contribution

I shaped the prototype's user journeys and feature priorities, then developed and refined the interface with AI assistance. My work turned the proposed Atelier and Corporate services into demo flows for the group's presentation. The wider consulting analysis and proposal were group work.

## Design decisions

**Extending the existing ordering experience.** Atelier and Corporate sit alongside Pickup and Delivery and share the same order-history structure. I kept these journeys within the app's existing navigation so the group could demonstrate the proposed services as additions to the customer experience.

## Guided presentation demos

Open a link or scan its QR code to start on Home with a guide pointing to the relevant service.

<table>
  <tr>
    <th>Atelier</th>
    <th>Corporate</th>
  </tr>
  <tr>
    <td align="center"><a href="https://et5003-chagee-app-prototype.vercel.app/atelier-demo"><img src="docs/qr-codes/atelier-demo.png" width="220" alt="Scan to open the guided Atelier demo on the homepage"></a></td>
    <td align="center"><a href="https://et5003-chagee-app-prototype.vercel.app/corporate-demo"><img src="docs/qr-codes/corporate-demo.png" width="220" alt="Scan to open the guided Corporate demo on the homepage"></a></td>
  </tr>
  <tr>
    <td><a href="https://et5003-chagee-app-prototype.vercel.app/atelier-demo">Open /atelier-demo</a><br>Home → ATELIER → Tea Discovery Board for Two</td>
    <td><a href="https://et5003-chagee-app-prototype.vercel.app/corporate-demo">Open /corporate-demo</a><br>Home → CORPORATE → Meeting Tea Box</td>
  </tr>
</table>

**Files for your slides**

- **Atelier:** [High-resolution QR PNG](docs/qr-codes/atelier-demo.png) · [Vector QR SVG](docs/qr-codes/atelier-demo.svg) · [Slide-ready QR panel](docs/qr-codes/atelier-slide-panel.png)
- **Corporate:** [High-resolution QR PNG](docs/qr-codes/corporate-demo.png) · [Vector QR SVG](docs/qr-codes/corporate-demo.svg) · [Slide-ready QR panel](docs/qr-codes/corporate-slide-panel.png)

The [main app demo](https://et5003-chagee-app-prototype.vercel.app/) opens normally without a guide. Each guided link shows only its own prompt; close it or choose a service to dismiss it for that tab's session. Dismissing one guide does not dismiss the other. Navigation stays manual and no package is preselected. Atelier prices and Corporate quotations remain blank; this demo creates no real bookings, enquiries or payments.

## Prototype snapshots

<table>
  <tr>
    <th>Atelier pairings</th>
    <th>Corporate packages</th>
  </tr>
  <tr>
    <td><img src="docs/images/atelier-menu.png" width="240" alt="Atelier menu showing the Tea Pairing Plate and Tea Discovery Board for Two with prices blank"></td>
    <td><img src="docs/images/corporate-packages.png" width="240" alt="Corporate menu showing Meeting Tea Box, Office Tea Table and Atelier Team Session with prices blank"></td>
  </tr>
</table>

Screenshots show the academic prototype, including proposed products and generated concept photography. They are not screenshots of an official China service.

The [updated homepage preview](docs/images/home-emblems.jpg) shows the illustrated Atelier and Corporate shortcuts with NEW tags. Transparent artwork, a separate NEW badge and slide-use notes are available in the [service emblem kit](public/assets/brand/service-emblems/ASSET-NOTES.md).

## The proposed experience

### Atelier: tea, waffles and Geelato

Atelier brings a dine-in tea-and-dessert experience into selected existing outlets, while retaining the everyday ordering journeys.

| Offering | Proposed contents |
| --- | --- |
| **Tea Pairing Plate** | One tea-infused waffle, one Geelato tasting portion and one selected tea. |
| **Tea Discovery Board for Two** | One sharing waffle, two Geelato tasting portions and two selected teas. |
| **Tea to Dessert Session** | An optional 30-minute guided tasting and waffle-finishing experience. |

Customers can choose a sample outlet, customise the available pairing preferences, set quantities, select a date and time, and review or edit the visit details. Pairings are counted as pairings; guided sessions are counted as guests. Suitable sample outlets are filtered for the hosted session.

Saving adds an **unconfirmed demo visit request** to Orders. It does not reserve a table, verify availability or take payment.

### Corporate: meeting and workplace refreshments

Corporate gives organisers a structured way to describe a meeting, office tea break or hosted team occasion.

| Package | Proposed contents |
| --- | --- |
| **Meeting Tea Box** | Selected tea beverages, cakes and baked goods in individual attendee packs, with scheduled handover. |
| **Office Tea Table** | Attendee-matched tea with shared cake and bakery platters, a requested delivery window and separately agreed setup. |
| **Atelier Team Session** | A hosted outlet experience with an agreed menu, headcount, time and service. |

Organisers can enter event requirements, attendee numbers, contact details, dietary needs, invoice preferences and one-off or recurring frequency. They can change packages and edit the review without losing the entered details. **Use a sample event** provides fictional information for a quick demonstration.

Saving adds an **unconfirmed demo enquiry** to Orders. The prototype does not send an enquiry, issue a quotation, activate a subscription or allocate a fulfilment outlet. Menus, capacity, dietary requirements and delivery or hosting arrangements would require confirmation.

### The shared app

- **Pickup and Delivery:** Browse sample tea, bakery, cake and merchandise selections; customise drinks and quantities. Delivery starts with a fictional China address selector.
- **Geelato discovery:** Explore sample participating outlets rather than add a takeaway Geelato order.
- **Orders:** Filter Pickup, Delivery, Atelier and Corporate records; open saved details and plan a similar visit or event.
- **Me:** View the reference-inspired membership layout and sample benefits, open My Orders, and switch between English and Chinese.
- **Device preview:** Switch between iPhone and Pixel 10, with a simulated mobile keyboard and device navigation.

The interface follows the user-supplied Singapore app references, with fictional China locations and account details. The proposed journeys extend that visual language; they do not represent CHAGEE's current China app.

## Try the demo

Use the [guided presentation links and QR codes](#guided-presentation-demos) above, or explore the main app freely. Existing direct journey links remain available for compatibility.

**Atelier walkthrough**

1. Open **Atelier** from Home or the Menu service tabs.
2. Choose a pairing, or switch to **Tea session** for the guided experience.
3. Select a sample outlet, customise the available preferences and set the quantity.
4. Choose a date and time, review the details, and try editing a selection.
5. Save the demo request, then open it under **Orders → Atelier**.

**Corporate walkthrough**

1. Open **Corporate** and choose one of the three packages.
2. Continue to event details; fill the form or choose **Use a sample event**.
3. Set the attendees, timing, frequency and relevant requirements.
4. Review the enquiry. Try changing the package or editing the event details.
5. Save the demo enquiry, then open it under **Orders → Corporate**.

Use **Me → View Rewards** to see the sample benefits panel. The bottom **Menu** button always opens a fresh Pickup menu. Reload the page to reset the demonstration and clear requests saved during that session.

## Commercial and financial scope

The proposal connects additional tea-and-dessert occasions and workplace orders to the use of existing outlets. The prototype demonstrates customer interactions; it does not establish incremental demand, profitability, off-peak utilisation or franchisee returns.

Atelier prices, Corporate quotations and their totals remain blank pending the group's costed plan. Everyday catalogue prices are illustrative RMB amounts, not verified mainland China prices; delivery fees are excluded. Financial projections, investment requirements and rollout decisions are outside this repository's demo scope.

## Scope and limitations

- No live orders, reservations, enquiries, payments, contracts or subscriptions are created.
- Requests are held in memory and clear on refresh; there is no backend, authentication or account synchronisation.
- Outlets, capacities, dates, times, membership values and order history are demonstration data.
- Singapore reference products and partnerships are not evidence of mainland China availability.
- No live inventory, delivery routing, corporate account management or capacity-based order allocation is connected.
- Membership cards, balances and banners are informational. Selected auxiliary controls show a short demo-unavailable notice.
- No customer study or production experiment validates the proposed commercial outcomes.

## Implementation and credits

Built with React, TypeScript and Vite, using the bundled Product Design mobile-preview starter. App-specific screens and styles sit alongside the preserved device, scrolling, keyboard and navigation runtime. Vercel hosts the static frontend, with the project connected to this GitHub repository.

AI tools assisted with implementation and concept imagery. Feature choices and refinements were directed and reviewed through the student project. CHAGEE names, branding and reference artwork remain the property of their respective owners. The waffle, dessert and corporate spread photographs are generated illustrations of the proposed offerings.

<details>
<summary>Visual references and source notes</summary>

- **User-supplied Singapore app screenshots:** The main visual references for Home, the menu/category rail, order history and membership layout. Screenshot-derived artwork used by the app is in `public/assets/sg-reference/`.
- **[Official CHAGEE Singapore App Store listing](https://apps.apple.com/sg/app/chagee/id6502439682):** Supporting international app and brand-icon reference. It does not establish China feature availability.
- **[FoodTalks / China Beverage News](https://www.foodtalks.cn/news/50644):** Archived China mini-programme screen references from 2023, used during early research rather than presented as the current China interface.
- **[CHAGEE China privacy policy](https://h5-cn.chagee.com/agreement?type=0):** Supporting context for digital service categories, not evidence that the proposed Atelier or managed Corporate service exists.
- **[CHAGEE Singapore ordering help](https://chageesingapore.zendesk.com/hc/en-us/articles/14588900562447-How-do-I-place-an-order-on-the-CHAGEE-APP):** Supporting international ordering-flow reference.
- **Generated assets:** See the [Atelier asset notes](public/assets/concepts/atelier-asset-provenance.md) and [Home campaign notes](public/assets/sg-reference/china-campaign-provenance.md). These record concept-art provenance, not live CHAGEE products or campaigns.

</details>

## Run locally

Use Node.js 24 and npm. From the repository root:

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 4188 --strictPort
```

Open `http://127.0.0.1:4188/`. No API keys, accounts or environment variables are required.

```sh
npm run check:runtime
npm run build
npm run test:sites
```

The static frontend builds to `dist/client`. The build also prepares the starter's optional Sites worker output. Vercel uses `npm run build` and serves `dist/client`, as defined in [vercel.json](vercel.json).

## Repository contents

- `src/`: app screens, styles and mobile-preview runtime.
- `public/assets/`: device assets, reference artwork and concept photography.
- `docs/images/`: prototype screenshots used in this README.
- `docs/qr-codes/`: verified Atelier and Corporate QR codes, vector versions and slide-ready panels.
- `scripts/` and `mobile-runtime.lock.json`: runtime integrity and build preparation.
- `tests/`: mobile-runtime fixtures and hosting checks.
- `worker/` and `.openai/hosting.json`: optional Sites hosting inputs retained from the starter.
- [AGENTS.md](AGENTS.md): project conventions and runtime safeguards.
