/* ════════════════════════════════════════════════════════════
   DATA FILE  –  update this file each week
   ════════════════════════════════════════════════════════════

   PLAYERS  (edit list as roster changes)
   Each player: { nr, firstName, lastName }

   MATCHES  (add one object per match)
   Each match: {
     date         : 'DD/MM/YYYY',
     opponent     : 'Club naam',
     goalsFor     : 0,
     goalsAgainst : 0,
     players: [
       {
         nr          : 1,        // must match a player nr above
         present     : true,     // true / false
         goals       : 0,
         yellowCards : 0,
         redCards    : 0
       }, ...
     ]
   }
   ════════════════════════════════════════════════════════════ */

const PLAYERS = [
  { nr:  1, firstName: 'Simon',     lastName: 'De Spiegeleer'      },
  { nr:  2, firstName: 'Matthias',  lastName: 'Bonte'              },
  { nr:  3, firstName: 'Yune',      lastName: 'De Donder'          },
  { nr:  4, firstName: 'Thomas',    lastName: 'Heyvaert'           },
  { nr:  5, firstName: 'Jeroen',    lastName: 'De Backer'          },
  { nr:  6, firstName: 'Jens',      lastName: 'Du Mongh'           },
  { nr:  8, firstName: 'Vincent',   lastName: 'De Spiegeleer'      },
  { nr:  9, firstName: 'Perry',     lastName: 'Van Den Branden'    },
  { nr: 10, firstName: 'Joran',     lastName: 'Lemaire'            },
  { nr: 11, firstName: 'Jeroen',    lastName: 'Somers'             },
  { nr: 12, firstName: 'Jens',      lastName: 'De Rycke'           },
  { nr: 13, firstName: 'Lucas',     lastName: 'Van Droogenbroeck'  },
  { nr: 14, firstName: 'Tayson',    lastName: 'Van Bellingen'      },
  { nr: 16, firstName: 'Arno',      lastName: 'Buyl'               },
  { nr: 17, firstName: 'Ozgur',     lastName: 'Kircil'             },
  { nr: 91, firstName: 'Kevin',     lastName: 'Vanhuffelen'        },
];

// ── Upcoming games ───────────────────────────────────────────
// Add future fixtures here as they're announced (e.g. from the
// club's .ics schedule). Once a game is played, remove it here
// and add the result as a new entry in MATCHES below.
// Each game: { date: 'DD/MM/YYYY', time: 'HH:MM', opponent: 'Club naam', home: true/false }
const UPCOMING_GAMES = [
  { date: '16/12/2026', time: '22:00', opponent: 'Pottekestamp',     home: false },
  { date: '21/12/2026', time: '22:00', opponent: 'Galacticos',       home: false },
];

// ── Leaderboard ───────────────────────────────────────────────
// Update this after each official ranking publication.
const LEADERBOARD = {
  // Official "Klassement 7-12" (gsp/gew/gel/verl/ptn verbatim, includes the 07/12 week 13 results).
  // goalsFor/goalsAgainst/saldo are summed from LEAGUE_MATCHES (not in the image).
  // NB: the official table lists 12 games for BALKANOS and REZZEKES TEGEN (an extra loss each, same points).
  // The calendar only allows 11 (bye in week 1 / week 3), so we corrected those two rows to 11 games.
  publishedDate: '07/12/2026',
  teams: [
    { pos:  1, name: "DE WEKE TINGELS", gsp: 12, gew: 11, gel: 0, verl: 1, goalsFor: 111, goalsAgainst:  44, saldo:   67, ptn: 33 },
    { pos:  2, name: "BALKANOS", gsp: 11, gew: 10, gel: 1, verl: 0, goalsFor: 105, goalsAgainst:  39, saldo:   66, ptn: 31 },
    { pos:  3, name: "POTTEKESTAMP", gsp: 11, gew: 8, gel: 1, verl: 2, goalsFor: 101, goalsAgainst:  45, saldo:   56, ptn: 25 },
    { pos:  4, name: "BIEMEN", gsp: 11, gew: 8, gel: 0, verl: 3, goalsFor:  85, goalsAgainst:  39, saldo:   46, ptn: 24 },
    { pos:  5, name: "LA FAMILIA", gsp: 12, gew: 6, gel: 1, verl: 5, goalsFor:  82, goalsAgainst:  63, saldo:   19, ptn: 19 },
    { pos:  6, name: "REZZEKES TEGEN", gsp: 11, gew: 6, gel: 0, verl: 5, goalsFor: 118, goalsAgainst:  59, saldo:   59, ptn: 18 },
    { pos:  7, name: "COCKY'S", gsp: 12, gew: 5, gel: 1, verl: 6, goalsFor:  90, goalsAgainst:  67, saldo:   23, ptn: 16 },
    { pos:  8, name: "DE SKOETEN", gsp: 12, gew: 3, gel: 1, verl: 8, goalsFor:  50, goalsAgainst:  93, saldo:  -43, ptn: 10 },
    { pos:  9, name: "GALACTICOS", gsp: 12, gew: 1, gel: 2, verl: 9, goalsFor:  42, goalsAgainst:  77, saldo:  -35, ptn:  5 },
    { pos: 10, name: "STB85", gsp: 10, gew: 0, gel: 2, verl: 8, goalsFor:  24, goalsAgainst: 131, saldo: -107, ptn:  2 },
    { pos: 11, name: "BLACK'XTRAS", gsp: 12, gew: 0, gel: 1, verl: 11, goalsFor:  23, goalsAgainst: 174, saldo: -151, ptn:  1 },
  ]
};

// ── League matches ───────────────────────────────────────────
// Every match across the full competition (not just ours), grouped
// by week. Add "bye: 'TEAM'" for the team that had no game that
// week. A played match has scoreHome/scoreAway (a forfeit also gets
// forfeit: true and its date); a scheduled-but-not-yet-played match has
// date/time instead — replace those with the score once it's known.
const LEAGUE_MATCHES = [
  { week: 1, bye: 'BALKANOS' },
  { week: 1, home: "COCKY'S",     away: 'REZZEKES TEGEN',  scoreHome:  3, scoreAway: 13 },
  { week: 1, home: "BLACK'XTRAS", away: 'STB85',            scoreHome:  4, scoreAway:  4 },
  { week: 2, bye: 'STB85' },
  { week: 2, home: 'LA FAMILIA',  away: 'DE SKOETEN',       scoreHome: 14, scoreAway:  4 },
  { week: 2, home: 'GALACTICOS',  away: 'DE WEKE TINGELS',  scoreHome:  3, scoreAway:  6 },
  { week: 2, home: "COCKY'S",     away: 'POTTEKESTAMP',     scoreHome:  4, scoreAway:  9 },
  { week: 2, home: "BLACK'XTRAS", away: 'BIEMEN',            scoreHome:  1, scoreAway: 11 },
  { week: 2, home: 'BALKANOS',    away: 'REZZEKES TEGEN',   scoreHome:  6, scoreAway:  4 },
  { week: 3, bye: 'REZZEKES TEGEN' },
  { week: 3, home: 'GALACTICOS',  away: 'LA FAMILIA',       scoreHome:  4, scoreAway:  4 },
  { week: 3, home: "COCKY'S",     away: 'DE SKOETEN',       scoreHome: 10, scoreAway:  0 },
  { week: 3, home: "BLACK'XTRAS", away: 'DE WEKE TINGELS',  scoreHome:  3, scoreAway: 19 },
  { week: 3, home: 'BALKANOS',    away: 'POTTEKESTAMP',     scoreHome:  3, scoreAway:  3 },
  { week: 3, home: 'STB85',       away: 'BIEMEN',           scoreHome:  3, scoreAway: 13 },

  { week: 4, bye: 'BIEMEN' },
  { week: 4, home: "COCKY'S",     away: 'GALACTICOS',      scoreHome:  7, scoreAway:  4 },
  { week: 4, home: "BLACK'XTRAS", away: 'LA FAMILIA',      scoreHome:  2, scoreAway: 20 },
  { week: 4, home: 'BALKANOS',    away: 'DE SKOETEN',      scoreHome: 13, scoreAway:  1 },
  { week: 4, home: 'STB85',       away: 'DE WEKE TINGELS', scoreHome:  5, scoreAway: 15 },
  { week: 4, home: 'REZZEKES TEGEN', away: 'POTTEKESTAMP', scoreHome:  2, scoreAway:  9 },

  { week: 5, bye: 'POTTEKESTAMP' },
  { week: 5, home: "BLACK'XTRAS", away: "COCKY'S",         scoreHome:  3, scoreAway: 20 },
  { week: 5, home: 'BALKANOS',    away: 'GALACTICOS',      scoreHome:  5, scoreAway:  3 },
  { week: 5, home: 'STB85',       away: 'LA FAMILIA',      scoreHome:  0, scoreAway:  9 },
  { week: 5, home: 'REZZEKES TEGEN', away: 'DE SKOETEN',   scoreHome:  9, scoreAway:  5 },
  { week: 5, home: 'BIEMEN',      away: 'DE WEKE TINGELS', scoreHome:  4, scoreAway:  7 },

  { week: 6, bye: 'DE WEKE TINGELS' },
  { week: 6, home: 'BALKANOS',    away: "BLACK'XTRAS",     scoreHome: 16, scoreAway:  4 },
  { week: 6, home: 'STB85',       away: "COCKY'S",         scoreHome:  1, scoreAway: 26 },
  { week: 6, home: 'REZZEKES TEGEN', away: 'GALACTICOS', scoreHome: 8, scoreAway: 5 },
  { week: 6, home: 'BIEMEN',      away: 'LA FAMILIA',      scoreHome:  4, scoreAway:  1 },
  { week: 6, home: 'POTTEKESTAMP', away: 'DE SKOETEN',     scoreHome: 13, scoreAway:  6 },

  { week: 7, bye: 'DE SKOETEN' },
  { week: 7, home: 'STB85',       away: 'BALKANOS',        scoreHome:  2, scoreAway: 14 },
  { week: 7, home: 'REZZEKES TEGEN', away: "BLACK'XTRAS",  scoreHome: 25, scoreAway:  0 },
  { week: 7, home: 'BIEMEN',      away: "COCKY'S",         scoreHome:  5, scoreAway:  2 },
  { week: 7, home: 'POTTEKESTAMP', away: 'GALACTICOS',     scoreHome: 11, scoreAway:  4 },
  { week: 7, home: 'DE WEKE TINGELS', away: 'LA FAMILIA',  scoreHome:  6, scoreAway:  3 },

  { week: 8, bye: 'LA FAMILIA' },
  { week: 8, home: 'REZZEKES TEGEN', away: 'STB85',        scoreHome: 30, scoreAway: 1 },
  { week: 8, home: 'BIEMEN',      away: 'BALKANOS',        scoreHome:  7, scoreAway: 10 },
  { week: 8, home: 'POTTEKESTAMP', away: "BLACK'XTRAS",    scoreHome: 20, scoreAway:  1 },
  { week: 8, home: 'DE WEKE TINGELS', away: "COCKY'S",     scoreHome: 10, scoreAway:  0 },
  { week: 8, home: 'DE SKOETEN',  away: 'GALACTICOS',      scoreHome:  5, scoreAway:  4 },

  { week: 9, bye: 'GALACTICOS' },
  { week: 9, home: 'BIEMEN',      away: 'REZZEKES TEGEN',  scoreHome:  7, scoreAway:  4 },
  { week: 9, home: 'POTTEKESTAMP', away: 'STB85',          scoreHome: 11, scoreAway:  1 },
  { week: 9, home: 'DE WEKE TINGELS', away: 'BALKANOS',    scoreHome:  5, scoreAway:  7 },
  { week: 9, home: 'DE SKOETEN',  away: "BLACK'XTRAS",     scoreHome: 10, scoreAway:  3 },
  { week: 9, home: 'LA FAMILIA',  away: "COCKY'S",         scoreHome:  4, scoreAway:  3 },

  // Restweek 1 sits between week 9 and week 10 (week 9.5 only for sorting)
  { week: 9.5, label: 'Restweek 1', home: 'DE SKOETEN', away: 'DE WEKE TINGELS', scoreHome:  2, scoreAway:  5 },
  { week: 9.5, home: 'LA FAMILIA',  away: 'POTTEKESTAMP',   scoreHome:  6, scoreAway: 11 },
  { week: 9.5, home: 'GALACTICOS',  away: 'BIEMEN',         scoreHome:  2, scoreAway:  8 },

  { week: 10, bye: "COCKY'S" },
  { week: 10, home: 'POTTEKESTAMP', away: 'BIEMEN',        scoreHome:  6, scoreAway:  4 },
  { week: 10, home: 'DE WEKE TINGELS', away: 'REZZEKES TEGEN', scoreHome: 14, scoreAway:  9 },
  { week: 10, home: 'DE SKOETEN',  away: 'STB85',          scoreHome:  4, scoreAway:  2 },
  { week: 10, home: 'LA FAMILIA',  away: 'BALKANOS',       scoreHome:  3, scoreAway: 14 },
  { week: 10, home: 'GALACTICOS',  away: "BLACK'XTRAS",    scoreHome:  3, scoreAway:  2 },

  { week: 11, bye: "BLACK'XTRAS" },
  { week: 11, home: 'DE WEKE TINGELS', away: 'POTTEKESTAMP', scoreHome:  8, scoreAway:  4 },
  { week: 11, home: 'GALACTICOS',  away: 'STB85',          scoreHome:  5, scoreAway:  5 },
  { week: 11, home: 'LA FAMILIA',  away: 'REZZEKES TEGEN', scoreHome:  0, scoreAway: 10, forfeit: true, date: '23/11/2026' },
  { week: 11, home: 'DE SKOETEN',  away: 'BIEMEN',         scoreHome:  3, scoreAway:  6 },
  { week: 11, home: "COCKY'S",     away: 'BALKANOS',       scoreHome:  3, scoreAway:  8 },

  { week: 12, bye: 'STB85' },
  { week: 12, home: 'DE SKOETEN',     away: 'LA FAMILIA',     scoreHome:  4, scoreAway:  8 },
  { week: 12, home: 'DE WEKE TINGELS', away: 'GALACTICOS',     scoreHome:  6, scoreAway:  4 },
  { week: 12, home: 'POTTEKESTAMP',   away: "COCKY'S",        scoreHome:  4, scoreAway:  6 },
  { week: 12, home: 'BIEMEN',         away: "BLACK'XTRAS",    scoreHome: 16, scoreAway:  0 },
  { week: 12, home: 'REZZEKES TEGEN', away: 'BALKANOS',       scoreHome:  4, scoreAway:  9 },

  { week: 13, bye: 'REZZEKES TEGEN' },
  { week: 13, home: 'LA FAMILIA',     away: 'GALACTICOS',     scoreHome: 10, scoreAway: 1 },
  { week: 13, home: 'DE SKOETEN',     away: "COCKY'S",        scoreHome: 6, scoreAway: 6 },
  { week: 13, home: 'DE WEKE TINGELS', away: "BLACK'XTRAS",    scoreHome: 10, scoreAway: 0 },
  { week: 13, home: 'POTTEKESTAMP',   away: 'BALKANOS',       date: '09/12/2026', time: '21:00' },
  { week: 13, home: 'BIEMEN',         away: 'STB85',          date: '09/12/2026', time: '22:00' },

  { week: 14, bye: 'BIEMEN' },
  { week: 14, home: 'GALACTICOS',     away: "COCKY'S",        date: '14/12/2026', time: '20:00' },
  { week: 14, home: 'LA FAMILIA',     away: "BLACK'XTRAS",    date: '14/12/2026', time: '21:00' },
  { week: 14, home: 'DE SKOETEN',     away: 'BALKANOS',       date: '14/12/2026', time: '22:00' },
  { week: 14, home: 'DE WEKE TINGELS', away: 'STB85',          date: '16/12/2026', time: '21:00' },
  { week: 14, home: 'POTTEKESTAMP',   away: 'REZZEKES TEGEN', date: '16/12/2026', time: '22:00' },

  { week: 15, bye: 'DE WEKE TINGELS' },
  { week: 15, home: "BLACK'XTRAS",    away: 'BALKANOS',          date: '21/12/2026', time: '20:00' },
  { week: 15, home: "COCKY'S",        away: 'STB85',                 date: '21/12/2026', time: '21:00' },
  { week: 15, home: 'GALACTICOS',     away: 'REZZEKES TEGEN',     date: '21/12/2026', time: '22:00' },
  { week: 15, home: 'LA FAMILIA',     away: 'BIEMEN',             date: '06/01/2027', time: '21:00' },
  { week: 15, home: 'DE SKOETEN',     away: 'POTTEKESTAMP',       date: '06/01/2027', time: '22:00' },
];

const MATCHES = [
  // ── Match 1 – 02/09/2026 ──────────────────────────────────
  {
    date: '02/09/2026',
    opponent: 'Cockys',
    goalsFor: 13,
    goalsAgainst: 3,
    players: [
      { nr:  1, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Simon De Spiegeleer
      { nr:  2, present: true,  goals: 4, yellowCards: 0, redCards: 0 }, // Matthias Bonte
      { nr:  3, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Yune De Donder
      { nr:  4, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Thomas Heyvaert
      { nr:  5, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen De Backer
      { nr:  6, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Jens Du Mongh
      { nr:  8, present: true,  goals: 3, yellowCards: 0, redCards: 0 }, // Vincent De Spiegeleer
      { nr:  9, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Perry Van Den Branden
      { nr: 10, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Joran Lemaire
      { nr: 11, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen Somers
      { nr: 12, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jens De Rycke
      { nr: 13, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Lucas Van Droogenbroeck
      { nr: 14, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Tayson Van Bellingen
      { nr: 16, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Arno Buyl
      { nr: 17, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Ozgur Kircil
      { nr: 91, present: true,  goals: 5, yellowCards: 0, redCards: 0 }, // Kevin Vanhuffelen
    ]
  },
  // ── Match 2 – 09/09/2026 ──────────────────────────────────
  {
    date: '09/09/2026',
    opponent: 'Balkanos',
    goalsFor: 4,
    goalsAgainst: 6,
    players: [
      { nr:  1, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Simon De Spiegeleer
      { nr:  2, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Matthias Bonte
      { nr:  3, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Yune De Donder
      { nr:  4, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Thomas Heyvaert
      { nr:  5, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen De Backer
      { nr:  6, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jens Du Mongh
      { nr:  8, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Vincent De Spiegeleer
      { nr:  9, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Perry Van Den Branden
      { nr: 10, present: true,  goals: 2, yellowCards: 0, redCards: 0 }, // Joran Lemaire
      { nr: 11, present: true,  goals: 2, yellowCards: 0, redCards: 0 }, // Jeroen Somers
      { nr: 12, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Jens De Rycke
      { nr: 13, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Lucas Van Droogenbroeck
      { nr: 14, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Tayson Van Bellingen
      { nr: 16, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Arno Buyl
      { nr: 17, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Ozgur Kircil
      { nr: 91, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Kevin Vanhuffelen
    ]
  },
  // ── Match 3 – 23/09/2026 ──────────────────────────────────
  {
    date: '23/09/2026',
    opponent: 'Pottekestamp',
    goalsFor: 2,
    goalsAgainst: 9,
    players: [
      { nr:  1, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Simon De Spiegeleer
      { nr:  2, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Matthias Bonte
      { nr:  3, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Yune De Donder
      { nr:  4, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Thomas Heyvaert
      { nr:  5, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen De Backer
      { nr:  6, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Jens Du Mongh
      { nr:  8, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Vincent De Spiegeleer
      { nr:  9, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Perry Van Den Branden
      { nr: 10, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Joran Lemaire
      { nr: 11, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen Somers
      { nr: 12, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Jens De Rycke
      { nr: 13, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Lucas Van Droogenbroeck
      { nr: 14, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Tayson Van Bellingen
      { nr: 16, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Arno Buyl
      { nr: 17, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Ozgur Kircil
      { nr: 91, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Kevin Vanhuffelen
    ]
  },
  // ── Match 4 – 30/09/2026 ──────────────────────────────────
  {
    date: '30/09/2026',
    opponent: 'De Skoeten',
    goalsFor: 9,
    goalsAgainst: 5,
    players: [
      { nr:  1, present: true,  goals: 2, yellowCards: 0, redCards: 0 }, // Simon De Spiegeleer
      { nr:  2, present: true,  goals: 3, yellowCards: 0, redCards: 0 }, // Matthias Bonte
      { nr:  3, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Yune De Donder
      { nr:  4, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Thomas Heyvaert
      { nr:  5, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen De Backer
      { nr:  6, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jens Du Mongh
      { nr:  8, present: true,  goals: 2, yellowCards: 0, redCards: 0 }, // Vincent De Spiegeleer
      { nr:  9, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Perry Van Den Branden
      { nr: 10, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Joran Lemaire
      { nr: 11, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen Somers
      { nr: 12, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jens De Rycke
      { nr: 13, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Lucas Van Droogenbroeck
      { nr: 14, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Tayson Van Bellingen
      { nr: 16, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Arno Buyl
      { nr: 17, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Ozgur Kircil
      { nr: 91, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Kevin Vanhuffelen
    ]
  },
  // ── Match 5 – 05/10/2026 ──────────────────────────────────
  {
    date: '05/10/2026',
    opponent: 'Galacticos',
    goalsFor: 8,
    goalsAgainst: 5,
    players: [
      { nr:  1, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Simon De Spiegeleer
      { nr:  2, present: true,  goals: 3, yellowCards: 1, redCards: 0 }, // Matthias Bonte
      { nr:  3, present: true,  goals: 0, yellowCards: 1, redCards: 0 }, // Yune De Donder
      { nr:  4, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Thomas Heyvaert
      { nr:  5, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen De Backer
      { nr:  6, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jens Du Mongh
      { nr:  8, present: true,  goals: 2, yellowCards: 0, redCards: 0 }, // Vincent De Spiegeleer
      { nr:  9, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Perry Van Den Branden
      { nr: 10, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Joran Lemaire
      { nr: 11, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen Somers
      { nr: 12, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Jens De Rycke
      { nr: 13, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Lucas Van Droogenbroeck
      { nr: 14, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Tayson Van Bellingen
      { nr: 16, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Arno Buyl
      { nr: 17, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Ozgur Kircil
      { nr: 91, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Kevin Vanhuffelen
    ]
  },
  // ── Match 6 – 12/10/2026 ──────────────────────────────────
  {
    date: '12/10/2026',
    opponent: "Black'Xtras",
    goalsFor: 25,
    goalsAgainst: 0,
    players: [
      { nr:  1, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Simon De Spiegeleer
      { nr:  2, present: true,  goals: 9, yellowCards: 0, redCards: 0 }, // Matthias Bonte
      { nr:  3, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Yune De Donder
      { nr:  4, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Thomas Heyvaert
      { nr:  5, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen De Backer
      { nr:  6, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Jens Du Mongh
      { nr:  8, present: true,  goals: 3, yellowCards: 0, redCards: 0 }, // Vincent De Spiegeleer
      { nr:  9, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Perry Van Den Branden
      { nr: 10, present: true,  goals: 4, yellowCards: 0, redCards: 0 }, // Joran Lemaire
      { nr: 11, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen Somers
      { nr: 12, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jens De Rycke
      { nr: 13, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Lucas Van Droogenbroeck
      { nr: 14, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Tayson Van Bellingen
      { nr: 16, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Arno Buyl
      { nr: 17, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Ozgur Kircil
      { nr: 91, present: true,  goals: 8, yellowCards: 0, redCards: 0 }, // Kevin Vanhuffelen
    ]
  },
  // ── Match 7 – 19/10/2026 ──────────────────────────────────
  {
    date: '19/10/2026',
    opponent: 'STB85',
    goalsFor: 30,
    goalsAgainst: 1,
    players: [
      { nr:  1, present: true,  goals: 2, yellowCards: 0, redCards: 0 }, // Simon De Spiegeleer
      { nr:  2, present: true,  goals: 7, yellowCards: 0, redCards: 0 }, // Matthias Bonte
      { nr:  3, present: true,  goals: 2, yellowCards: 0, redCards: 0 }, // Yune De Donder
      { nr:  4, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Thomas Heyvaert
      { nr:  5, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen De Backer
      { nr:  6, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Jens Du Mongh
      { nr:  8, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Vincent De Spiegeleer
      { nr:  9, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Perry Van Den Branden
      { nr: 10, present: true,  goals: 8, yellowCards: 0, redCards: 0 }, // Joran Lemaire
      { nr: 11, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen Somers
      { nr: 12, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jens De Rycke
      { nr: 13, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Lucas Van Droogenbroeck
      { nr: 14, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Tayson Van Bellingen
      { nr: 16, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Arno Buyl
      { nr: 17, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Ozgur Kircil
      { nr: 91, present: true,  goals: 10, yellowCards: 0, redCards: 0 }, // Kevin Vanhuffelen
    ]
  },
  // ── Match 8 – 26/10/2026 ──────────────────────────────────
  {
    date: '26/10/2026',
    opponent: 'Biemen',
    goalsFor: 4,
    goalsAgainst: 7,
    players: [
      { nr:  1, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Simon De Spiegeleer
      { nr:  2, present: true,  goals: 3, yellowCards: 0, redCards: 0 }, // Matthias Bonte
      { nr:  3, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Yune De Donder
      { nr:  4, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Thomas Heyvaert
      { nr:  5, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen De Backer
      { nr:  6, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jens Du Mongh
      { nr:  8, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Vincent De Spiegeleer
      { nr:  9, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Perry Van Den Branden
      { nr: 10, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Joran Lemaire
      { nr: 11, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen Somers
      { nr: 12, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jens De Rycke
      { nr: 13, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Lucas Van Droogenbroeck
      { nr: 14, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Tayson Van Bellingen
      { nr: 16, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Arno Buyl
      { nr: 17, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Ozgur Kircil
      { nr: 91, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Kevin Vanhuffelen
    ]
  },
  // ── Match 9 – 16/11/2026 ──────────────────────────────────
    {
    date: '16/11/2026',
    opponent: 'De Weke Tingels',
    goalsFor: 9,
    goalsAgainst: 14,
    players: [
      { nr:  1, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Simon De Spiegeleer
      { nr:  2, present: true,  goals: 3, yellowCards: 0, redCards: 0 }, // Matthias Bonte
      { nr:  3, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Yune De Donder
      { nr:  4, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Thomas Heyvaert
      { nr:  5, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen De Backer
      { nr:  6, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jens Du Mongh
      { nr:  8, present: true,  goals: 3, yellowCards: 0, redCards: 0 }, // Vincent De Spiegeleer
      { nr:  9, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Perry Van Den Branden
      { nr: 10, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Joran Lemaire
      { nr: 11, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen Somers
      { nr: 12, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jens De Rycke
      { nr: 13, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Lucas Van Droogenbroeck
      { nr: 14, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Tayson Van Bellingen
      { nr: 16, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Arno Buyl
      { nr: 17, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Ozgur Kircil
      { nr: 91, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Kevin Vanhuffelen
    ]
  },
  // ── Match 10 – 02/12/2026 ─────────────────────────────────
  {
    date: '02/12/2026',
    opponent: 'Balkanos',
    goalsFor: 4,
    goalsAgainst: 9,
    players: [
      { nr:  1, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Simon De Spiegeleer
      { nr:  2, present: true,  goals: 1, yellowCards: 0, redCards: 0 }, // Matthias Bonte
      { nr:  3, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Yune De Donder
      { nr:  4, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Thomas Heyvaert
      { nr:  5, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen De Backer
      { nr:  6, present: true,  goals: 2, yellowCards: 1, redCards: 0 }, // Jens Du Mongh
      { nr:  8, present: true,  goals: 0, yellowCards: 1, redCards: 0 }, // Vincent De Spiegeleer
      { nr:  9, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Perry Van Den Branden
      { nr: 10, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Joran Lemaire
      { nr: 11, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jeroen Somers
      { nr: 12, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Jens De Rycke
      { nr: 13, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Lucas Van Droogenbroeck
      { nr: 14, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Tayson Van Bellingen
      { nr: 16, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Arno Buyl
      { nr: 17, present: false, goals: 0, yellowCards: 0, redCards: 0 }, // Ozgur Kircil
      { nr: 91, present: true,  goals: 0, yellowCards: 0, redCards: 0 }, // Kevin Vanhuffelen
    ]
  },
  // Add a match object here after each game (structure: see top of file).
];
