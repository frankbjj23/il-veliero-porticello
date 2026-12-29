# Il Veliero Porticello

![Il Veliero Porticello terrace overlooking the sea with an orange spritz](public/og.png)

A responsive website and digital menu for **Il Veliero**, a bar, sandwich shop,
and drink venue on the Porticello waterfront in Santa Flavia, Sicily.

**Live site:** [ilvelieroporticello.com](https://ilvelieroporticello.com/)

## Project presentation

<table>
  <tr>
    <td width="50%">
      <img
        src="docs/project-assets/frank-smith-iii-il-veliero-project-likeness.png"
        alt="AI-assisted likeness of Frank Smith III reviewing the Il Veliero website project at a laptop."
      />
    </td>
    <td width="50%">
      <img
        src="docs/project-assets/il-veliero-live-site.png"
        alt="Live Il Veliero restaurant website showing its Porticello waterfront hero and navigation."
      />
    </td>
  </tr>
  <tr>
    <td>Project portrait created from Frank Smith III's authorized reference photographs.</td>
    <td>Verified capture of the active Il Veliero website.</td>
  </tr>
</table>

Watch the [Il Veliero project video](https://youtu.be/tl2KBDlMIUc) for a concise
overview of the source-material review, menu organization, and responsive
delivery process.

## Paid client project

Frank Smith III was contracted and paid to create this website. The source
material consisted of photographs of the establishment's printed menu and
venue rather than structured content or design files.

The delivery process included:

- extracting menu categories, item names, ingredients, and handwritten prices
  from photographed pages;
- manually reviewing the extracted content against the original images;
- translating the printed menu's navy, yellow, rope, and maritime identity into
  a responsive digital experience;
- adding Google Maps and a direct Google review action;
- generating a downloadable QR code that points to the final domain;
- publishing the source through GitHub and deploying the production site;
- connecting and validating the custom domain and DNS records.

## Customer features

- Mobile-friendly menu categories and item cards
- Venue photography and waterfront presentation
- Direct directions through Google Maps
- Dated Google rating, two attributed five-star excerpts and a direct Google review link
- Downloadable, print-ready QR code
- Custom production domain

## Technology

- Next.js
- React
- TypeScript
- CSS
- vinext / Cloudflare runtime
- GitHub
- Custom DNS

## Local development

Requirements: Node.js `>=22.13.0`

```bash
npm ci --ignore-scripts
npm run dev
npm run lint
npm run typecheck
npm test
```

The tests build the worker and render the static GitHub Pages site into
`pages-dist/`. The published menu, reviews and links work without JavaScript.

## Updating reviews

The rating in `app/venue.ts` is a manually checked snapshot. Confirm the
rating on [Google Maps](https://www.google.com/maps/search/?api=1&query=Il%20Veliero%20Porticello&query_place_id=ChIJJ6wKfAjjGRMReaFJXp_FxX8)
at Via Francesco Zizzo 41 before changing the score and month together.
The two Google excerpts were sourced from
[Restaurant Guru](https://restaurantguru.it/Il-veliero-Porticello).
Keep the original wording, author and language when updating excerpts.

## Project case study

Read the full case study on
[Frank Smith III's official website](https://franksmithlll.com/paid-client-website-from-menu-photos-il-veliero-frank-smith-iii).

## Credits

- Client: Il Veliero, Porticello
- Website design and development: Frank Smith III
