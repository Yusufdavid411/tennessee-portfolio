export const samples = [
  {
    "id": "valor",
    "name": "$VALOR",
    "role": "Mod",
    "kind": "moderation",
    "members": 3504,
    "color": "V"
  },
  {
    "id": "toy-story",
    "name": "Toy Story 5",
    "role": "Admin",
    "kind": "admin",
    "members": 4145,
    "color": "5"
  },
  {
    "id": "ggk",
    "name": "GGK TG Community",
    "role": "Raid Meister 2",
    "kind": "campaigns",
    "members": 951,
    "color": "G"
  },
  {
    "id": "pup",
    "name": "ThePupOnSOL",
    "role": "Admin",
    "kind": "admin",
    "members": 713,
    "color": "P"
  },
  {
    "id": "mystery",
    "name": "$MYSTERY on ETH",
    "role": "Mod",
    "kind": "moderation",
    "members": 99,
    "color": "M"
  },
  {
    "id": "furfication",
    "name": "Furfication",
    "role": "Admin",
    "kind": "admin",
    "members": 2326,
    "color": "F"
  },
  {
    "id": "owl",
    "name": "Night watching Owl",
    "role": "Raid mod",
    "kind": "campaigns",
    "members": 392,
    "color": "N"
  },
  {
    "id": "winners",
    "name": "Winner Circle",
    "role": "Admin",
    "kind": "admin",
    "members": 29,
    "color": "W"
  },
  {
    "id": "toby",
    "name": "$TOBY",
    "role": "Mod",
    "kind": "moderation",
    "members": 10,
    "color": "T"
  },
  {
    "id": "copium",
    "name": "$COPIUM",
    "role": "Copenesse",
    "kind": "custom",
    "members": 79,
    "color": "C"
  },
  {
    "id": "erioh",
    "name": "ERIOH | LOUNGE",
    "role": "Legend",
    "kind": "custom",
    "members": 148,
    "color": "E"
  },
  {
    "id": "mission-burn",
    "name": "Mission Burn",
    "role": "Mod",
    "kind": "moderation",
    "members": 293,
    "color": "M"
  },
  {
    "id": "kol",
    "name": "KOL and Frens",
    "role": "Admin",
    "kind": "admin",
    "members": 198,
    "color": "K"
  },
  {
    "id": "live-token",
    "name": "LiveToken Official Community",
    "role": "Admin",
    "kind": "admin",
    "members": 70,
    "color": "L"
  },
  {
    "id": "bullx",
    "name": "$BULLXCOIN",
    "role": "MOD",
    "kind": "moderation",
    "members": 720,
    "color": "B"
  },
  {
    "id": "one-percent",
    "name": "The 1%",
    "role": "Admin",
    "kind": "admin",
    "members": 23,
    "color": "1"
  },
  {
    "id": "raiders",
    "name": "Raiders Inc",
    "role": "Admin",
    "kind": "admin",
    "members": 96,
    "color": "R"
  },
  {
    "id": "promise",
    "name": "Promise gambles chat",
    "role": "mod",
    "kind": "moderation",
    "members": 1253,
    "color": "P"
  }
];
export const types = {all:'All work', admin:'Admin', moderation:'Moderation', campaigns:'Campaigns', custom:'Custom roles'};
export const filterSamples = (key)=>key==='all'?samples:samples.filter(sample=>sample.kind===key);
