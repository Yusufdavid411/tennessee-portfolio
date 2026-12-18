// Neutral context based on the supplied Telegram group descriptions or public previews.
export const projectNotes = {
  ggk: 'The Telegram description identifies GGK as a Solana community. The public link opens the GGK Portal.',
  'toy-story': 'The Telegram title names a Pump.fun launch for this project.',
  owl: 'The public Telegram bio and artwork use an owl theme.',
  mystery: 'The Telegram bio describes a frog inspired by Matt Furie’s The Night Riders. The market screenshot shows the MYSTERY/WETH pair on Ethereum.',
  valor: 'The Telegram description names America Launchpad as the project’s launch platform.',
  'mission-burn': 'The Telegram description presents this as a community centered on token burning.',
  'live-token': 'The Telegram description identifies it as the LIVE project’s community for discussion and sharing ideas.',
};

const mysteryMarket = {
  path: './assets/evidence-extra/mystery-market.webp',
  label: 'Market snapshot',
  alt: 'MYSTERY/WETH market screenshot on Ethereum, showing the Uniswap V2 pair at the time of capture',
  note: 'Historical market data, not current prices or evidence of Tennessee’s role.',
};

export function evidenceSlides(id, name) {
  const group = {
    path: './assets/evidence-full/' + id + '.webp',
    label: 'Telegram group',
    alt: 'Full Telegram group screenshot for ' + name + ', showing the visible membership list and Tennessee’s role',
  };
  return id === 'mystery' ? [group, mysteryMarket] : [group];
}
