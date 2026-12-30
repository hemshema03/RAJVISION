# Raj Vision

A static, single-page website for Raj Vision in Vellamadai, Coimbatore. The
App Router page uses the supplied Readylink tariff snapshot and public business
details. It does not collect visitor details or submit bookings.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Update plan details

The tariff source of truth is `data/readylink-plans.ts`. Update the typed
`readylinkCatalog.plans` entries and category data together from Readylink's
published tariff page. Keep unique plan IDs, allowances, validity, telephone
and OTT benefits accurate, and update `checkedOn` after verifying the source.
The website uses this static snapshot and does not fetch provider data when
visitors open the page. Fees and availability should be confirmed with the
local team.

Public business details and phone links are maintained in `data/business.ts`.
The Raj Vision and Readylink logos are in `public/images/`. The service
photographs are stored locally so static hosting does not depend on
third-party image requests.

## Static hosting

`npm run build` creates the pre-rendered website in `out/`. Upload the contents
of `out/` to a static host that serves `index.html` and the adjacent `_next/`
and `images/` assets. Do not run `next start` to host the static export.

## Photography

The two locally hosted photographs are from Unsplash and are used under the
Unsplash License:

- Living room: https://images.unsplash.com/photo-1600607687939-ce8a6c25118c
- People working at a laptop: https://images.unsplash.com/photo-1516321318423-f06f85e504b3

Images are stored locally so static hosting does not depend on third-party
image requests.
