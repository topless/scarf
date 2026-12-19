import { clubs } from './clubs.ts'
import type { Details, Game } from './game.ts'

// Lowercase wordmark, "Scarf" only at the start of a sentence. See docs/brand.md.
export const siteName = 'scarf'
// The public address when the build is given none (SITE_URL), as feeds and share cards print it.
export const defaultSiteUrl = 'https://scarf.fan'

// The sports scarf covers. The pages speak each sport's language (kickoff or tip-off, stadium or
// arena; see page.ts), so a new sport is added here and given its words there.
export type Sport = 'football' | 'basketball'

// The club competitions scarf covers, by path slug: each has a page at /{sport}/{competition}/
// listing this season's clubs. A club names its competition in config (clubs.ts); the list is
// refreshed each season with the clubs.
export type Competition = 'champions-league' | 'euroleague' | 'eurocup'
export const COMPETITIONS: Record<Competition, { name: string; sport: Sport; season: string }> = {
  'champions-league': { name: 'Champions League', sport: 'football', season: '2026-27' },
  euroleague: { name: 'EuroLeague', sport: 'basketball', season: '2026-27' },
  eurocup: { name: 'EuroCup', sport: 'basketball', season: '2026-27' },
}
export const competitionPath = (competition: Competition): string => `${COMPETITIONS[competition].sport}/${competition}`

export interface Team {
  // URL slugs. The path scheme is frozen because subscriptions point at it (docs/development.md, Paths):
  // the feed is /{country}/{sport}.ics and the team page /{country}/{sport}/ for a national team,
  // /{country}/{sport}/{club}.ics and /{country}/{sport}/{club}/ for a club (teamPath below).
  country: keyof typeof COUNTRIES
  sport: Sport
  // A club: listed under its country, below the national teams, and on its competition's page. Its
  // path slug, its name as fans say it, its home city and ground (the club's own facts, hand-entered
  // like TV and tickets), the competition it plays this season, and its crest's file name under
  // assets/crests/ once one is there (the pages fall back to the kit stripes without it).
  club?: { slug: string; name: string; city: string; ground: string; competition: Competition; crest?: string }
  name: string // "Greece football", "Olympiacos basketball": how the page and the calendar name call the team
  side: string // how the feed description calls the team, in full
  // Stripe colours from the flag or kit; the first one is the calendar colour (docs/brand.md).
  colours: [string, string] | [string, string, string]
  // The team's flag as flag-icons names it: the ISO 3166-1 alpha-2 code in lowercase ('gr'), or
  // one of the package's sub-national codes for a team without a country of its own ('gb-eng').
  // A club carries its country's.
  flag: string
  // A EuroLeague Basketball season code names its competition too: E2026 is EuroLeague 2026-27,
  // U2026 EuroCup 2026-27 (src/euroleague.ts).
  source: { kind: 'uefa'; teamId: number } | { kind: 'fiba'; event: string; teamCode: string } | { kind: 'euroleague'; season: string; clubCode: string }
  // TV and tickets are in no data source. The broadcaster is stable per rights cycle, so it is
  // kept here per team; see docs/research-2026-10-02.md. `tickets` is where the team sells its home
  // games, shown in the visitors' feed too; `awayTickets` is where it sells its own fans the away
  // allocation, for a team that does (detailsFor below).
  defaults: Pick<Details, 'tv' | 'tickets'> & { awayTickets?: string }
}

// "greece/football", "greece/basketball/olympiacos": where a team's page and feeds live. Frozen.
export const teamPath = (team: Team): string => (team.club ? `${team.country}/${team.sport}/${team.club.slug}` : `${team.country}/${team.sport}`)
export const feedPath = (team: Team): string => `${teamPath(team)}.ics`
// The calendar name: team first, brand last.
export const feedName = (team: Team): string => `${team.name} · ${siteName}`
export const sharePath = (team: Team): string => `${teamPath(team)}/share.png`
// The country page at /{country}/ lists the country's teams; its share image sits next to it.
export const countrySharePath = (team: Team): string => `${team.country}/share.png`
export const landingSharePath = 'share.png' // the landing page's, at the site root
export const shareSize = { width: 1200, height: 630 } // the share image, the size chat apps expect

// Every country with a team, by slug: the name the pages print, the stripes and the flag. Its
// national teams wear the same stripes and flag; a club brings its own stripes. Stripes follow
// docs/brand.md's rule for a flag; Denmark and Serbia take the values listed there, France those
// of its basketball team below.
export const COUNTRIES = {
  albania: { name: 'Albania', colours: ['#FF0000', '#000000'], flag: 'al' },
  andorra: { name: 'Andorra', colours: ['#0018A8', '#FEDF00', '#D0103A'], flag: 'ad' },
  armenia: { name: 'Armenia', colours: ['#D90012', '#0033A0', '#F2A800'], flag: 'am' },
  austria: { name: 'Austria', colours: ['#C8102E', '#FFFFFF'], flag: 'at' },
  azerbaijan: { name: 'Azerbaijan', colours: ['#00B9E4', '#ED2939', '#3F9C35'], flag: 'az' },
  belarus: { name: 'Belarus', colours: ['#CE1720', '#007C30'], flag: 'by' },
  belgium: { name: 'Belgium', colours: ['#000000', '#FFD90C', '#F31830'], flag: 'be' },
  'bosnia-and-herzegovina': { name: 'Bosnia and Herzegovina', colours: ['#000099', '#FFCC00'], flag: 'ba' },
  bulgaria: { name: 'Bulgaria', colours: ['#00966E', '#D62612', '#FFFFFF'], flag: 'bg' },
  croatia: { name: 'Croatia', colours: ['#FF0000', '#FFFFFF', '#171796'], flag: 'hr' },
  cyprus: { name: 'Cyprus', colours: ['#D47600', '#FFFFFF'], flag: 'cy' },
  czechia: { name: 'Czechia', colours: ['#D7141A', '#11457E', '#FFFFFF'], flag: 'cz' },
  denmark: { name: 'Denmark', colours: ['#C60C30', '#FFFFFF'], flag: 'dk' },
  england: { name: 'England', colours: ['#CE1124', '#FFFFFF'], flag: 'gb-eng' },
  estonia: { name: 'Estonia', colours: ['#1791FF', '#000000', '#FFFFFF'], flag: 'ee' },
  'faroe-islands': { name: 'Faroe Islands', colours: ['#D72828', '#003897', '#FFFFFF'], flag: 'fo' },
  finland: { name: 'Finland', colours: ['#002F6C', '#FFFFFF'], flag: 'fi' },
  france: { name: 'France', colours: ['#0055A4', '#FFFFFF', '#EF4135'], flag: 'fr' },
  georgia: { name: 'Georgia', colours: ['#FF0000', '#FFFFFF'], flag: 'ge' },
  germany: { name: 'Germany', colours: ['#000000', '#DD0000', '#FFCC00'], flag: 'de' },
  gibraltar: { name: 'Gibraltar', colours: ['#DA000C', '#FFFFFF'], flag: 'gi' },
  greece: { name: 'Greece', colours: ['#0D5EAF', '#FFFFFF'], flag: 'gr' },
  hungary: { name: 'Hungary', colours: ['#D43516', '#FFFFFF', '#388D00'], flag: 'hu' },
  iceland: { name: 'Iceland', colours: ['#003897', '#FFFFFF', '#D72828'], flag: 'is' },
  israel: { name: 'Israel', colours: ['#0038B8', '#FFFFFF'], flag: 'il' },
  italy: { name: 'Italy', colours: ['#009246', '#FFFFFF', '#CE2B37'], flag: 'it' },
  kazakhstan: { name: 'Kazakhstan', colours: ['#00ABC2', '#FFEC2D'], flag: 'kz' },
  kosovo: { name: 'Kosovo', colours: ['#244AA5', '#D0A650'], flag: 'xk' },
  latvia: { name: 'Latvia', colours: ['#981E32', '#FFFFFF'], flag: 'lv' },
  liechtenstein: { name: 'Liechtenstein', colours: ['#002B7F', '#CE1126'], flag: 'li' },
  lithuania: { name: 'Lithuania', colours: ['#FDB913', '#006A44', '#C1272D'], flag: 'lt' },
  luxembourg: { name: 'Luxembourg', colours: ['#ED2939', '#FFFFFF', '#00A1DE'], flag: 'lu' },
  malta: { name: 'Malta', colours: ['#CF142B', '#FFFFFF'], flag: 'mt' },
  moldova: { name: 'Moldova', colours: ['#00319C', '#FFDE00', '#DE2110'], flag: 'md' },
  montenegro: { name: 'Montenegro', colours: ['#C40308', '#D3AE3B'], flag: 'me' },
  netherlands: { name: 'Netherlands', colours: ['#AE1C28', '#FFFFFF', '#21468B'], flag: 'nl' },
  'north-macedonia': { name: 'North Macedonia', colours: ['#D20000', '#FFE600'], flag: 'mk' },
  'northern-ireland': { name: 'Northern Ireland', colours: ['#CC0000', '#FFFFFF'], flag: 'gb-nir' },
  norway: { name: 'Norway', colours: ['#ED2939', '#FFFFFF', '#002664'], flag: 'no' },
  poland: { name: 'Poland', colours: ['#DC143C', '#FFFFFF'], flag: 'pl' },
  portugal: { name: 'Portugal', colours: ['#006600', '#FF0000'], flag: 'pt' },
  'republic-of-ireland': { name: 'Republic of Ireland', colours: ['#009A49', '#FFFFFF', '#FF7900'], flag: 'ie' },
  romania: { name: 'Romania', colours: ['#00319C', '#FFDE00', '#DE2110'], flag: 'ro' },
  'san-marino': { name: 'San Marino', colours: ['#19B6EF', '#FFFFFF'], flag: 'sm' },
  scotland: { name: 'Scotland', colours: ['#0065BD', '#FFFFFF'], flag: 'gb-sct' },
  serbia: { name: 'Serbia', colours: ['#C6363C', '#0C4076', '#FFFFFF'], flag: 'rs' },
  slovakia: { name: 'Slovakia', colours: ['#0B4EA2', '#EE1C25', '#FFFFFF'], flag: 'sk' },
  slovenia: { name: 'Slovenia', colours: ['#0000BF', '#D50000', '#FFFFFF'], flag: 'si' },
  spain: { name: 'Spain', colours: ['#AA151B', '#F1BF00'], flag: 'es' },
  sweden: { name: 'Sweden', colours: ['#005293', '#FECB00'], flag: 'se' },
  switzerland: { name: 'Switzerland', colours: ['#D52B1E', '#FFFFFF'], flag: 'ch' },
  turkiye: { name: 'Türkiye', colours: ['#E30A17', '#FFFFFF'], flag: 'tr' },
  ukraine: { name: 'Ukraine', colours: ['#0057B8', '#FFD700'], flag: 'ua' },
  // Four colours and a stripe takes three: the hoist's red, the green and the black, without the white.
  'united-arab-emirates': { name: 'United Arab Emirates', colours: ['#FF0000', '#00732F', '#000000'], flag: 'ae' },
  wales: { name: 'Wales', colours: ['#00AB39', '#D21034', '#FFFFFF'], flag: 'gb-wls' },
} satisfies Record<string, { name: string; colours: Team['colours']; flag: string }>

// A team's side as its source identifies it: the key a game's `sides` carries (game.ts).
export const sourceKey = ({ source }: Team): string =>
  source.kind === 'uefa' ? `uefa:${source.teamId}` : source.kind === 'fiba' ? `fiba:${source.teamCode}` : `euroleague:${source.clubCode}`

// A team's country as the pages draw it: a club's card and bar show the country's flag as a small
// mark next to its home city, over the club's own stripes.
export const countryOf = (team: Team) => COUNTRIES[team.country]

// The home broadcaster of each country's own Nations League 2026-27 games (#172): UEFA's "Where to
// watch the Nations League" list of 2026-11-10 unless the line names another source; where UEFA names
// several, the ones the line's press source puts on the team's own games. UEFA sells the qualifiers
// with it through 2028, so it stands for the Euro 2028 qualifiers too. A team written out above keeps
// its own. Missing: no source names one (Andorra: only UEFA.tv).
// https://www.uefa.com/uefanationsleague/news/02a9-219ae5c877f5-740390ccb3e5-1000--where-to-watch-the-nations-league-tv-broadcast-partners-li/
const NATIONS_LEAGUE_TV: Partial<Record<keyof typeof COUNTRIES, string>> = {
  albania: 'Digitalb (Albanian TV)', // "live and exclusively on DigitAlb", balkanweb.com
  armenia: 'Public TV of Armenia, Fast TV (Armenian TV)',
  austria: 'ORF (Austrian TV)', // all six group games on ORF 1, weekend.at
  azerbaijan: 'CBC Sport (Azerbaijani TV)',
  belarus: 'CTV (Belarusian TV)',
  belgium: 'VTM, RTL (Belgian TV)',
  'bosnia-and-herzegovina': 'BHRT, Arena Sport, MY TV (Bosnian TV)',
  bulgaria: 'MAX One, gong.bg (Bulgarian TV)',
  croatia: 'Nova TV (Croatian TV)', // Czechia v Croatia "na Novoj TV", index.hr, 2026-09-26
  cyprus: 'CyBC, Cytavision (Cypriot TV)',
  czechia: 'ČT sport (Czech TV)', // mediaguru.cz, autumn 2026
  denmark: 'TV 2 (Danish TV)',
  estonia: 'ERR, Go3 (Estonian TV)',
  'faroe-islands': 'KVF, TV 2 (Faroese TV)',
  finland: 'Yle, MTV Katsomo (Finnish TV)',
  france: "TF1, L'Équipe (French TV)",
  georgia: '1TV, Silk Go (Georgian TV)',
  gibraltar: 'GBC (Gibraltarian TV)',
  hungary: 'M4 Sport (Hungarian TV)', // national team games on M4 until 2028, infostart.hu
  iceland: 'Sýn, Viaplay (Icelandic TV)',
  israel: 'Sport 5, Sport 1 (Israeli TV)',
  italy: 'Rai (Italian TV)', // Rai 1 has all of Italy's games, diretta.it
  kazakhstan: 'Qazsport (Kazakh TV)',
  kosovo: 'Artmotion (Kosovan TV)',
  latvia: 'LTV7 (Latvian TV)', // LTV holds Latvia's UEFA games, lvportals.lv, 2024
  liechtenstein: 'Landeskanal, DAZN (Liechtenstein TV)',
  lithuania: 'LRT (Lithuanian TV)',
  luxembourg: 'RTL (Luxembourgish TV)',
  malta: 'TVMSport (Maltese TV)',
  moldova: 'TRM (Moldovan TV)',
  montenegro: 'RTCG, Arena Sport (Montenegrin TV)',
  netherlands: 'NOS, Ziggo Sport (Dutch TV)',
  'north-macedonia': 'MRT, Arena Sport (Macedonian TV)',
  // The BBC keeps the home nations' games until mid-2028 (sportcal.com, 2026-06-25).
  'northern-ireland': 'BBC Northern Ireland, BBC iPlayer (British TV)',
  norway: 'TV 2 (Norwegian TV)',
  poland: 'TVP (Polish TV)', // TVP shows all six Poland games, flashscore.pl
  portugal: 'RTP, Sport TV (Portuguese TV)',
  'republic-of-ireland': 'RTÉ, Virgin Media (Irish TV)',
  romania: 'Antena 1 (Romanian TV)', // Romania's games on Antena 1 alone, spotmedia.ro
  'san-marino': 'San Marino RTV (Sammarinese TV)',
  scotland: 'BBC Scotland, BBC iPlayer (Scottish TV)',
  serbia: 'RTS, Arena Sport (Serbian TV)',
  slovakia: 'STVR, Sport1 (Slovak TV)',
  slovenia: 'Sportklub (Slovenian TV)',
  sweden: 'Viaplay (Swedish TV)',
  turkiye: 'ATV (Turkish TV)', // the national team free-to-air on ATV, aspor.com.tr, 2026-09
  ukraine: 'Megogo (Ukrainian TV)',
  wales: 'S4C, BBC (Welsh TV)', // every autumn game on S4C, nation.cymru
}

// The home broadcaster of each country's own World Cup 2027 qualifiers (#172), from the federation's
// or broadcaster's preview of a 2025-26 or 2026 window. Missing: no source names one (Bosnia and
// Herzegovina, Hungary, Montenegro, Netherlands, Portugal, Serbia, Sweden).
const FIBA_TV: Partial<Record<keyof typeof COUNTRIES, string>> = {
  croatia: 'Arena Sport (Croatian TV)', // https://www.index.hr/clanak.aspx?id=2810520
  estonia: 'ERR (Estonian TV)', // https://news.err.ee/1609952867/watch-estonia-v-sweden-in-men-s-basketball-world-cup-qualifier-friday-evening
  finland: 'Yle (Finnish TV)', // https://yle.fi/a/74-20196657
  georgia: '1TV (Georgian TV)', // https://1tv.ge/lang/en/news/georgia-begins-world-cup-qualifying-campaign-against-ukraine-tonight-live-coverage-on-gpb-first-channel/
  iceland: 'RÚV (Icelandic TV)', // https://www.ruv.is/sjonvarp/flokkur/ithrottir
  israel: 'Sport 5 (Israeli TV)', // rights through 2029: https://www.ice.co.il/tv/news/article/1092462
  italy: 'Sky Sport, NOW (Italian TV)', // https://sport.sky.it/basket/2026/07/01/italia-basket-islanda-lituania-qualificazioni-mondiali
  latvia: 'LTV7 (Latvian TV)', // through 2029: https://www.lsm.lv/raksts/sports/basketbols/09.10.2024-latvijas-televizija-iegust-tiesibas-parraidit-nozimigakos-basketbola-turnirus-ari-valstsvienibu-speles.a571892/
  lithuania: 'LRT (Lithuanian TV)', // https://www.lrt.lt/naujienos/sportas/10/2978279/lrt-tiesiogiai-rodys-rinktines-kovas-debiutuos-naujas-komentatoriu-duetas
  poland: 'TVP Sport (Polish TV)', // https://www.tvp.info/95096789/polska-niemcy-koszykowka-eliminacje-ms-2027-stawka-awans-na-mistrzostwa-swiata-transmisja-w-tvp
  slovenia: 'TV Slovenija, Arena Sport (Slovenian TV)', // https://www.rtvslo.si/n/792121
  turkiye: 'TRT 1, S Sport (Turkish TV)', // https://www.aspor.com.tr/milli-takim/2026/08/31/canli-izle-izlanda-turkiye-maci-saat-kacta-hangi-kanalda
  ukraine: 'Suspilne Sport, Kyivstar TV (Ukrainian TV)', // https://www.obozrevatel.com/ukr/sport-oboz/daniya-ukraina-anons-ta-vsi-podrobitsi-matchu-vidboru-do-chs-2027-z-basketbolu.htm
}

// A team of one of those countries, with its home broadcaster where one is known. Tickets stay empty
// until an official page confirms them.
function team(country: keyof typeof COUNTRIES, sport: Sport, source: Team['source'], tv?: string): Team {
  const { name, colours, flag } = COUNTRIES[country]
  return { country, sport, name: `${name} ${sport}`, side: `${name} men's national ${sport} team`, colours, flag, source, defaults: tv ? { tv } : {} }
}
const football = (country: keyof typeof COUNTRIES, teamId: number) => team(country, 'football', { kind: 'uefa', teamId }, NATIONS_LEAGUE_TV[country])
const basketball = (country: keyof typeof COUNTRIES, teamCode: string) =>
  team(country, 'basketball', { kind: 'fiba', event: 'fiba-basketball-world-cup-2027-european-qualifiers', teamCode }, FIBA_TV[country])

export const teams: Team[] = [
  {
    country: 'greece',
    sport: 'football',
    name: 'Greece football',
    side: "Greece men's national football team",
    colours: ['#0D5EAF', '#FFFFFF'],
    flag: 'gr',
    source: { kind: 'uefa', teamId: 49 },
    defaults: {
      // Confirmed for the Nations League 2026-27. Euro 2028 qualifiers are likely but
      // unconfirmed: re-check in early 2027.
      tv: 'Alpha, Novasports (Greek TV)',
      tickets: 'https://www.pame-ethniki.gr/gnfc/showProductList.html',
      // The federation sells the away allocation on the same portal (Germany v Greece, docs/research-2026-10-02.md).
      awayTickets: 'https://www.pame-ethniki.gr/gnfc/showProductList.html',
    },
  },
  {
    country: 'greece',
    sport: 'basketball',
    name: 'Greece basketball',
    side: "Greece men's national basketball team",
    colours: ['#0D5EAF', '#FFFFFF'],
    flag: 'gr',
    // One FIBA event per competition: a new competition needs a new event here.
    source: { kind: 'fiba', event: 'fiba-basketball-world-cup-2027-european-qualifiers', teamCode: 'GRE' },
    defaults: {
      tv: 'ERT (Greek TV)',
    },
  },
  {
    country: 'spain',
    sport: 'football',
    name: 'Spain football',
    side: "Spain men's national football team",
    colours: ['#AA151B', '#F1BF00'],
    flag: 'es',
    source: { kind: 'uefa', teamId: 122 },
    defaults: {
      // RTVE shows the Nations League 2026-27 on La 1 and RTVE Play (checked 2026-10-17):
      // https://www.rtve.es/play/videos/uefa-nations-league/nations-league-croacia-espana-hora/17253700/
      tv: 'La 1 (Spanish TV)',
      // The federation's own ticket shop, which lists every national-team game on sale.
      tickets: 'https://tickets.rfef.es/',
    },
  },
  {
    country: 'spain',
    sport: 'basketball',
    name: 'Spain basketball',
    side: "Spain men's national basketball team",
    colours: ['#AA151B', '#F1BF00'],
    flag: 'es',
    // The same competition page as Greece, so the build fetches it once for both. The team code
    // is the one the page uses (test/fixtures/fiba-games.html).
    source: { kind: 'fiba', event: 'fiba-basketball-world-cup-2027-european-qualifiers', teamCode: 'ESP' },
    defaults: {
      // The federation's previews of the 2027 qualifiers name Teledeporte and Vamos (checked 2026-10-17):
      // https://www.feb.es/seleccionmasculina/2026/8/30/baloncesto/enorme-desafio-atenas-frente-grecia-lunes-1800h-teledeporte-vamos/106145.aspx
      tv: 'Teledeporte, Vamos (Spanish TV)',
      // The federation's ticket page for the men's team: one link per home game as it goes on sale.
      tickets: 'https://www.feb.es/entradasseam.aspx',
    },
  },
  {
    country: 'france',
    sport: 'basketball',
    name: 'France basketball',
    side: "France men's national basketball team",
    colours: ['#0055A4', '#FFFFFF', '#EF4135'],
    flag: 'fr',
    // The same competition page as Greece and Spain; one request serves all three.
    source: { kind: 'fiba', event: 'fiba-basketball-world-cup-2027-european-qualifiers', teamCode: 'FRA' },
    defaults: {
      // The team's official calendar lists every 2027 qualifier on beIN Sports (checked 2026-10-17):
      // https://www.teamfrancebasket.com/schedule/2026
      tv: 'beIN Sports (French TV)',
      // The federation's ticket shop, linked from every ffbb.com page.
      tickets: 'https://billetterie.ffbb.com/fr',
    },
  },
  {
    country: 'germany',
    sport: 'basketball',
    name: 'Germany basketball',
    side: "Germany men's national basketball team",
    colours: ['#000000', '#DD0000', '#FFCC00'],
    flag: 'de',
    source: { kind: 'fiba', event: 'fiba-basketball-world-cup-2027-european-qualifiers', teamCode: 'GER' },
    defaults: {
      // The federation's preview of the 2027 qualifiers window says "bei MagentaSport" (checked 2026-10-17):
      // https://www.basketball-bund.de/dbb-herren-world-cup-qualifier-gegen-polen-in-frankfurt/
      tv: 'MagentaSport (German TV)',
      // The federation's ticket shop ("Tickets für DBB-Events" on basketball-bund.de).
      tickets: 'https://www.ticket-onlineshop.com/ols/dbb/',
    },
  },
  {
    country: 'switzerland',
    sport: 'football',
    name: 'Switzerland football',
    side: "Switzerland men's national football team",
    colours: ['#D52B1E', '#FFFFFF'],
    flag: 'ch',
    // Team id confirmed on 2026-10-17: uefa.com's team page is /teams/128--switzerland/, and the one
    // probe allowed by #35 (teamId=128,47,39, November 2026) answered Slovenia v Switzerland and
    // Switzerland v Scotland for it.
    source: { kind: 'uefa', teamId: 128 },
    defaults: {
      // SRG SSR holds every game of the men's team through the 2027-28 season, Nations League
      // included, on SRF, RTS and RSI; a few games per two years are sublicensed to CH Media's
      // channels in German-speaking Switzerland (checked 2026-10-17):
      // https://www.srgssr.ch/de/news-medien/news/nationalmannschafts-fussball-bis-2028-bei-der-srg
      tv: 'SRF, RTS, RSI (Swiss TV)',
      // The federation's ticketing page, which announces each home game as it goes on sale.
      tickets: 'https://www.football.ch/sfv/nationalteams/ticketing.aspx',
    },
  },
  {
    country: 'england',
    sport: 'football',
    name: 'England football',
    side: "England men's national football team",
    colours: ['#CE1124', '#FFFFFF'], // red first, so the calendar is not white
    flag: 'gb-eng',
    // Team id 39: in the batched probe response of 2026-10-17 (test/fixtures/uefa-matches.json)
    // and again in the #35 probe (England v Croatia, Spain v England).
    source: { kind: 'uefa', teamId: 39 },
    defaults: {
      // The FA: ITV shows every England men's game outside tournament finals, Nations League,
      // qualifiers and friendlies, from September 2024 to June 2028 (checked 2026-10-22):
      // https://www.englandfootball.com/articles/2023/Sep/19/itv-england-men-games-tv-deal-2024-2028-20230919
      tv: 'ITV (British TV)',
      // Wembley's ticket page, where the "England Tickets" link on englandfootball.com goes: every
      // England game on sale, home and away.
      tickets: 'https://www.wembleystadium.com/tickets/',
      awayTickets: 'https://www.wembleystadium.com/tickets/',
    },
  },
  {
    country: 'germany',
    sport: 'football',
    name: 'Germany football',
    side: "Germany men's national football team",
    colours: ['#000000', '#DD0000', '#FFCC00'],
    flag: 'de',
    // Team id confirmed on 2026-10-17: uefa.com's team page is /teams/47--germany/, and the #35
    // probe answered Serbia v Germany and Germany v Netherlands for it.
    source: { kind: 'uefa', teamId: 47 },
    defaults: {
      // Nations League 2026-27: ARD and ZDF share the home games, RTL has the away games, per the
      // federation's match FAQs and ZDF's press note (checked 2026-10-17):
      // https://www.dfb.de/news/nations-league-klopp-premiere-gegen-die-niederlande-live-bei-rtl
      // https://presseportal.zdf.de/pressemitteilung/uefa-nations-league-2026-2027-live-im-zdf-deutschland-serbien-im-oktober
      // The channel of a given game goes in src/manual.ts once a rights holder has named it.
      tv: 'ARD or ZDF at home, RTL away (German TV)',
      // The federation's ticket shop, which lists every national-team game on sale.
      tickets: 'https://tickets.dfb.de/',
    },
  },
  // Every other UEFA member (#76). Ids from the one probe of 2026-10-30, competitionId=2014: the 156
  // league-phase games of the Nations League 2026-27 name 54 teams, every member but suspended Russia.
  // Each comment is the team's group there; test/fixtures/uefa-matches.json keeps the games to come.
  football('albania', 2), // C1
  football('andorra', 60618), // D1
  football('armenia', 57419), // C2
  football('austria', 8), // B3
  football('azerbaijan', 57154), // D2
  football('belarus', 57155), // C1
  football('belgium', 13), // A1
  football('bosnia-and-herzegovina', 60094), // B4
  football('bulgaria', 20), // C4
  football('croatia', 56370), // A3
  football('cyprus', 33), // C2
  football('czechia', 58837), // A3
  football('denmark', 35), // A4
  football('estonia', 56556), // C4
  football('faroe-islands', 51218), // C3
  football('finland', 42), // C1
  football('france', 43), // A1
  football('georgia', 57157), // B2
  football('gibraltar', 94080), // D1
  football('hungary', 57), // B2
  football('iceland', 58), // C4
  football('israel', 65), // B3
  football('italy', 66), // A1
  football('kazakhstan', 65146), // C3
  football('kosovo', 2608110), // B3
  football('latvia', 56558), // C2
  football('liechtenstein', 81), // D2
  football('lithuania', 56557), // D2
  football('luxembourg', 82), // C4
  football('malta', 88), // D1
  football('moldova', 57160), // C3
  football('montenegro', 92853), // C2
  football('netherlands', 95), // A2
  football('north-macedonia', 59205), // B1
  football('northern-ireland', 63), // B2
  football('norway', 101), // A4
  football('poland', 109), // B4
  football('portugal', 110), // A4
  football('republic-of-ireland', 64), // B3
  football('romania', 113), // B4
  football('san-marino', 50168), // C1
  football('scotland', 117), // B1
  football('serbia', 147), // A2
  football('slovakia', 58836), // C3
  football('slovenia', 57163), // B1
  football('sweden', 127), // B4
  football('turkiye', 135), // A1
  football('ukraine', 57166), // B2
  football('wales', 144), // A4
  // Every other team still in the 2027 qualifiers (#76), from the page fetched once on 2026-10-30.
  // Each comment is the team's second-round group. The eight out after the first round (Austria,
  // Belgium, Cyprus, Czechia, Denmark, Great Britain, Romania, Switzerland) play other FIBA
  // competitions now, a page each, so they stay out, as Denmark did in #31.
  basketball('bosnia-and-herzegovina', 'BIH'), // J
  basketball('croatia', 'CRO'), // K
  basketball('estonia', 'EST'), // L
  basketball('finland', 'FIN'), // L
  basketball('georgia', 'GEO'), // I
  basketball('hungary', 'HUN'), // L
  basketball('iceland', 'ISL'), // J
  basketball('israel', 'ISR'), // K
  basketball('italy', 'ITA'), // J
  basketball('latvia', 'LAT'), // K
  basketball('lithuania', 'LTU'), // J
  basketball('montenegro', 'MNE'), // I
  basketball('netherlands', 'NED'), // K
  basketball('poland', 'POL'), // K
  basketball('portugal', 'POR'), // I
  basketball('serbia', 'SRB'), // J
  basketball('slovenia', 'SLO'), // L
  basketball('sweden', 'SWE'), // L
  basketball('turkiye', 'TUR'), // J
  basketball('ukraine', 'UKR'), // I
  // The clubs (src/clubs.ts), after every national team.
  ...clubs,
]

// What a game takes from config in `team`'s feed: the team's own TV line, and the home side's ticket
// link, as the host sells the game, so both feeds carry the same one. A team that sells its own away
// allocation names that page in `awayTickets`, which wins in its own feed. A game whose sides the
// source has not named has no host to ask, so no link.
const bySide = new Map(teams.map((team) => [sourceKey(team), team]))
export function detailsFor(team: Team, game: Pick<Game, 'sides'>): Pick<Details, 'tv' | 'tickets'> {
  const host = game.sides?.[0]
  const tickets = host === sourceKey(team) ? team.defaults.tickets : (team.defaults.awayTickets ?? bySide.get(host ?? '')?.defaults.tickets)
  return { tv: team.defaults.tv, tickets }
}
