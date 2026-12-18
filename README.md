# Tennessee — Web3 community portfolio

A dependency-free portfolio for Telegram moderation and community operations. This GitHub Pages edition keeps the complete website, styles, filters and sanitized evidence inside `index.html`. Open it directly in a browser. The work gallery uses links when JavaScript is disabled.

## Preview locally

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000`.

## Publish on GitHub Pages

In this repository, choose **Settings → Pages → Deploy from a branch → main → / (root)**. The deployment and live URL appear in Pages settings. No secrets, dependencies, or environment variables are needed.

## Update the portfolio

- Update Tennessee’s Telegram and X links in the Contact section of `index.html` if either handle changes.
- Each work sample has a title, verbatim role label, historical member count and role category. Keep these separate from what Tennessee offers as a service.
- When adding evidence, keep only the relevant role row and remove unrelated members, private group identifiers, invites and notification overlays. Do not commit the raw screenshots. Treat custom labels as labels, not as independent proof of duties or employment. Do not report trading metrics as work results without evidence of attribution.
- Use relative links so the site works under a GitHub Pages project path.

## Design references

[Johnn Onchain's portfolio](https://john-onchain-community-portfolio.lovable.app/) is the supplied reference for pairing roles with work samples. [Dev Dasondi](https://www.devdasondi.com/) and [Hammad Altaf Hafiz](https://web3commie.com/) were secondary references for separating community work from service offerings. The layout, copy and visual identity here are original.
