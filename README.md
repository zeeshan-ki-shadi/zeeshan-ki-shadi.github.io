# Wedding Invitation — Muhammad Zeeshan Butt

A premium digital wedding invitation for Muhammad Zeeshan Butt and the Daughter of M Ijaz Butt.

## Celebrations

- Mehndi: Friday, 22 January 2027, 6:00 PM – 10:00 PM
- Sehra Bandi: Saturday, 23 January 2027, 5:00 PM
- Barat: Saturday, 23 January 2027, 6:00 PM – 10:00 PM
- Walima: Sunday, 24 January 2027, 6:00 PM – 10:00 PM

All event details live in `src/data/wedding.ts`.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

This is a static site. Guests do not need an account, and no backend is required.

## Invite links

Add the code to the end of the site address. Codes are set in `src/data/guest.ts`.

| Invitation | Link ending |
|---|---|
| All functions | `?dawat=Shaadi-Mubarak` |
| Mehndi + Walima | `?dawat=Rang-e-Khushi` |
| Walima only | `?dawat=Dawat-e-Walima` |

A missing or wrong code shows the Walima only.
