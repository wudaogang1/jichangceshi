const regionSet = (codes) => new Set(codes.trim().split(/\s+/u))

// Snapshot of the linked platform documents, checked on 2026-12-01.
// Territories with exceptions are handled separately where an IP country code is too broad.
const chatgptRegions = regionSet(`
  AD AE AF AG AL AM AO AR AT AU AW AX AZ BA BB BD BE BF
  BG BH BI BJ BL BM BN BO BR BS BT BW BZ CA CD CF CG CH
  CI CL CM CO CR CV CY CZ DE DJ DK DM DO DZ EC EE EG ER
  ES ET FI FJ FM FO FR GA GB GD GE GF GH GL GM GN GP GQ
  GR GT GW GY HN HR HT HU ID IE IL IN IQ IS IT JM JO JP
  KE KG KH KI KM KN KR KW KY KZ LA LB LC LI LK LR LS LT
  LU LV LY MA MC MD ME MF MG MH MK ML MM MN MQ MR MT MU
  MV MW MX MY MZ NA NC NE NG NI NL NO NP NR NZ OM PA PE
  PF PG PH PK PL PM PS PT PW PY QA RE RO RS RW SA SB SC
  SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SZ TD TF
  TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA
  VC VN VU WF WS YE YT ZA ZM ZW
`)
const claudeRegions = regionSet(`
  AD AE AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI
  BJ BN BO BR BS BT BW BZ CA CD CF CG CH CI CL CM CO CR
  CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM
  FR GA GB GD GE GH GM GN GQ GR GT GW GY HN HR HT HU ID
  IE IL IN IQ IS IT JM JO JP KE KG KH KI KM KN KR KW KZ
  LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK
  ML MN MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NR
  NZ OM PA PE PG PH PK PL PS PT PW PY QA RO RS RW SA SB
  SC SD SE SG SI SK SL SM SN SO SR SS ST SV SZ TD TG TH
  TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VN
  VU WS ZA ZM ZW
`)
const claudeTerritoryParents = {
  AS: 'US', AX: 'FI', AI: 'GB', AW: 'NL', BL: 'FR', BM: 'GB', BQ: 'NL',
  CW: 'NL', FK: 'GB', FO: 'DK', GF: 'FR', GG: 'GB', GI: 'GB', GL: 'DK',
  GP: 'FR', GU: 'US', IM: 'GB', JE: 'GB', KY: 'GB', MF: 'FR', MP: 'US',
  MQ: 'FR', MS: 'GB', NC: 'FR', NF: 'AU', PF: 'FR', PM: 'FR', PN: 'GB',
  PR: 'US', RE: 'FR', SH: 'GB', SJ: 'NO', SX: 'NL', TC: 'GB', TK: 'NZ',
  VG: 'GB', VI: 'US', WF: 'FR', YT: 'FR',
}
const maxRegions = regionSet(`
  AD AG AI AL AM AR AS AT AU AW BA BB BD BE BG BN BO BR
  BS BT BZ CH CK CL CO CR CW CY CZ DE DK DM DO EC EE ES
  FI FJ FM FR GB GD GE GR GT GU GY HK HN HR HT HU ID IE
  IS IT JM KG KH KI KN KY KZ LA LC LI LK LT LU LV MD ME
  MH MK MM MN MO MP MS MT MV MX MY NI NL NO NP NR NU NZ
  PA PE PG PH PK PL PR PT PW PY RO RS SB SE SG SI SK SR
  SV TC TH TJ TK TL TO TR TT TV TW UA US UY VC VE VG VI
  VN VU WS
`)
const netflixExceptions = regionSet('CN KP RU SY')

// The Disney+ help article names broad regions. Only flag markets with a verified local Disney+ site.
const disneyMarkets = regionSet('AU CA GB HK JP KR SG TW US')

function listed(regions, country) {
  return regions.has(country) ? 'supported' : 'unlisted'
}

export const streamingServices = [
  {
    id: 'chatgpt', name: 'ChatGPT', group: 'AI', mark: 'AI',
    url: 'https://chatgpt.com/',
    policy: 'https://help.openai.com/en/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories',
    policyLabel: '官方地区清单',
    availability: (country) => country === 'UA' ? 'partial' : listed(chatgptRegions, country),
  },
  {
    id: 'netflix', name: 'Netflix', group: '流媒体', mark: 'N',
    url: 'https://www.netflix.com/',
    policy: 'https://help.netflix.com/en/node/14164',
    policyLabel: '官方地区说明',
    availability: (country) => {
      if (country === 'UA') return 'partial'
      return netflixExceptions.has(country) ? 'unavailable' : 'supported'
    },
  },
  {
    id: 'claude', name: 'Claude', group: 'AI', mark: 'C',
    url: 'https://claude.ai/',
    policy: 'https://www.anthropic.com/legal/supported-regions',
    policyLabel: '官方地区清单',
    availability: (country) => {
      if (country === 'UA') return 'partial'
      if (country === 'CK' || country === 'NU') return 'manual'
      return listed(claudeRegions, claudeTerritoryParents[country] ?? country)
    },
  },
  {
    id: 'tiktok', name: 'TikTok', group: '短视频', mark: 'T',
    url: 'https://www.tiktok.com/',
    policy: 'https://www.tiktok.com/support/faq_detail?id=7543896418571033093',
    policyLabel: '账号地区说明',
    availability: () => 'account',
  },
  {
    id: 'disney', name: 'Disney+', group: '流媒体', mark: 'D+',
    url: 'https://www.disneyplus.com/',
    policy: 'https://help.disneyplus.com/article/disneyplus-location-availability',
    policyLabel: '官方地区说明',
    availability: (country) => disneyMarkets.has(country) ? 'supported' : 'manual',
  },
  {
    id: 'max', name: 'HBO Max', group: '流媒体', mark: 'HBO',
    url: 'https://www.hbomax.com/',
    policy: 'https://help.hbomax.com/us/Answer/Detail/000002518',
    policyLabel: '官方地区清单',
    availability: (country) => listed(maxRegions, country),
  },
]
