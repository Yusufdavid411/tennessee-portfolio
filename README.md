# Tennessee — Web3 community portfolio

A ReactJS portfolio for Telegram moderation, community operations and launch support. The portfolio is written in React components and style objects, without any hand-authored HTML page or CSS stylesheet. The build generates the browser's HTML and JavaScript from React source.

## Local development

Use Node.js 22 or later. Run `npm ci`, then `npm test` and `npm run build`. Run `npm run dev` for a preview at http://127.0.0.1:3000. Restart the preview when editing the pre-rendered page or replacing assets.

## Vercel

Import `Yusufdavid411/tennessee-portfolio` into Vercel, with `main` as the production branch. The repository configuration uses `npm run build` and publishes `dist`. No environment variables are needed. Future Git pushes to the linked production branch trigger new builds. Do not use the retired GitHub Pages deployment.

## Update the portfolio

- Edit roles in `src/samples.js`, complete public project URLs and visible network context in `src/project-links.js`, and personal contacts or services in `src/App.jsx`. Never complete a truncated URL by guessing.
- Put authorized full Telegram screenshots in `public/assets/evidence-full`, matching their sample IDs. Retain the visible group and membership context, strip embedded file metadata, and exclude unrelated contact screenshots or personal phone numbers. Report labels and historical member counts as they appear, not as independent proof of ongoing employment, growth or token performance.
- Repository development and public Vercel deployment are separate from the private GitHub project board.

The gallery approach was informed by the supplied [Johnn Onchain portfolio](https://john-onchain-community-portfolio.lovable.app/). This React implementation has its own layout and styling.

Social platform marks come from [Simple Icons](https://github.com/simple-icons/simple-icons) 16.41.0. They identify linked destinations. Regular websites use a globe.

Gallery previews in `public/assets/project-avatars` are cropped only from the supplied Telegram group header. Use a neutral text fallback where the group avatar is not visible; do not substitute a member’s avatar. The complete screenshot remains available through the preview link.
