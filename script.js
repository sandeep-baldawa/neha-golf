/* ==========================================================================
   Neha Baldawa — junior golf recruiting profile
   --------------------------------------------------------------------------
   EDIT THIS BLOCK, NOT THE MARKUP.
   Anything left as an empty string hides its section rather than showing a
   placeholder. Run the page from a local file or localhost to see which
   fields are still unset.
   ========================================================================== */

const config = {
  // --- Contact ------------------------------------------------------------
  // Neha's own address was removed on 2026-11-24. Leaving this empty hides
  // the contact section and its nav link entirely.
  recruitingEmail: "",
  emailOwner: "",

  // --- Optional. Each one appears only once it has a value ----------------
  swingVideoUrl: "",            // unlisted YouTube link is fine
  resumeUrl: "",                // one-page PDF in this repo, e.g. "neha-baldawa-golf-resume.pdf"
  jgsProfileUrl: "https://www.juniorgolfscoreboard.com/ranking_lookup.asp?fname=Neha&lname=Baldawa&city=Pleasanton&state=CA",
  tugrProfileUrl: "https://tugr.org/junior/player/neha%20baldawa%20:%20pleasanton,%20ca;%20usa%20(2028)%7C%7CJUNIOR_GIRLS",
  ncsaProfileUrl: "",
  // Junior Golf Hub's ranking. Public, so a coach can check it without a
  // subscription — the one verification link here that needs no account.
  // JGH moved athlete pages to athletes.juniorgolfhub.com in Dec 2026; the old
  // /rankings/profile/<id>/ form 404s. If this link dies, look there first.
  jghProfileUrl: "https://athletes.juniorgolfhub.com/athlete/qCeWuOfJ/331790/NehaBaldawa",

  // Press coverage. Each entry appears in the verification links row.
  press: [
    {label: "NCS girls' golf, 2025", url: "", source: "Pleasanton Weekly"},
  ],

  // --- Player facts -------------------------------------------------------
  gradYear: 2028,
  school: "Foothill High School",
  location: "Pleasanton, California",
  team: "Varsity girls golf",
  handedness: "Right-handed",
  tours: "JGANC • JTNC • HJGT • U.S. Kids Golf • CIF high school",
  heightFtIn: "",               // e.g. "5'4\"" — coaches ask
  driverCarryYds: "",           // e.g. "205" — coaches ask

  // --- Timeline context ---------------------------------------------------
  // Appears under the career chart. Empty string = the note does not render.
  // The chart plots rounds in sequence rather than by date, so a layoff is
  // invisible without a note like this.
  timelineNote: "Out with injury from February to June 2026. The career chart plots rounds in sequence rather than by date, so the four-month layoff does not show as a gap.",

  // --- Academics ----------------------------------------------------------
  gpaUnweighted: "4.00",
  gpaNote: "Unweighted, through sophomore year",
  sat: "1460",
  satNote: "Retaking March 2027",
  coursework: "PLTW Principles of Biomedical Sciences",
  intendedMajor: "Pre-med / sports medicine",
  // Change to "American Red Cross Lifeguard" if she is guarding rather
  // than only certified — a job reads better than a course.
  certifications: "American Red Cross CPR/AED and First Aid",

  // --- Videos. Add objects here and the section appears -------------------
  // { title: "Driver, face-on and down-the-line", url: "https://youtu.be/…", note: "Recorded Aug 2026" }
  videos: [],

  // --- Analytics ----------------------------------------------------------
  // GoatCounter: cookieless, no consent banner needed. Sign up at goatcounter.com,
  // then paste the "data-goatcounter" endpoint here. Empty = no tracking at all.
  // e.g. "https://nehagolf.goatcounter.com/count"
  goatCounterUrl: "",

  // --- Schedule -----------------------------------------------------------
  // false hides EBAL league matches, leaving tournaments and championships.
  showLeagueMatches: true,

  // --- Development focus copy ---------------------------------------------
  // Toggles the wrist-injury sentence on or off.
  mentionInjury: true,

  // --- U.S. Kids Golf priority status -------------------------------------
  // Set level to "" to hide the card entirely.
  priorityStatus: {
    level: "8",
    division: "Girls 15-18",
    valid: "Mar 2026 – Feb 2028",
    // The finish that earned it is listed under tourFinishes below.
  },

  // Season-long local tour finishes. Newest first.
  tourFinishes: [
    {finish: "2nd", tour: "San Francisco Local Tour", season: "Fall 2026", division: "Girls 15-18"},
    {finish: "1st", tour: "Peninsula Local Tour", season: "Fall 2025", division: "Girls 15-18"},
    {finish: "2nd", tour: "San Francisco Local Tour", season: "Spring 2025", division: "Girls 15-18"},
  ],

  // Official U.S. Kids Golf player URL only.
  priorityStatusUrl: "",

  // --- Publish the rankings section? --------------------------------------
  // The fetcher collects these figures daily whatever this is set to, so the
  // history keeps building. This only controls whether the page shows them.
  showRankings: true,

  // --- Publish the JGS rank number? ---------------------------------------
  // Off by default. The linked JGS profile carries the current ranking.
  showJgsRankNumber: false,
  jgsRankNumber: "~3,240",
  // JGH ranks her ahead of JGS (2,707 against 3,187) because it counts the
  // small-field and one-day events JGS throws out. If you would rather all
  // three numbers appeared together, set showJgsRankNumber true as well —
  // showing only the most favourable one is the thing a coach would notice.
  showJghRankNumber: true,
};

/* ==========================================================================
   Ranking snapshot. Everything between the RANKINGS markers is rewritten by
   scripts/fetch-rankings.py on the daily run — do not hand-edit it, and do not
   move the markers.
   ========================================================================== */
/* RANKINGS:BEGIN */
const rankings = {
  "updated": "2027-01-01",
  "jgs": {
    "rank_overall": 3115,
    "gross_scoring_average": 85.05,
    "class_rank": 747,
    "state_rank": 517,
    "state_class_rank": 116,
    "events": 9,
    "strength_of_tournaments": 96.47,
    "scoring_diff": 9.92
  },
  "tugr": {
    "global": 3216,
    "relative_strokes": 22.3856979,
    "country": 2812,
    "state": 668,
    "county": 29,
    "hometown": 9,
    "rounds": 53,
    "competitors_played": 115,
    "competitors_beaten": 35,
    "win_rate": 30.4
  },
  "jgh": {
    "rank_overall": 2707,
    "class_rank": 655,
    "state_rank": 592,
    "scoring_average": 84.44,
    "scoring_diff": 12.27,
    "tournaments": 27,
    "rounds": 36
  },
  "history": [
    {
      "date": "2026-11-25",
      "jgs.rank_overall": 3317,
      "jgs.gross_scoring_average": 86.9,
      "jgs.class_rank": 797,
      "jgs.state_rank": 519,
      "jgs.state_class_rank": 115,
      "jgs.events": 10,
      "jgs.strength_of_tournaments": 94.7,
      "jgs.scoring_diff": 11.17,
      "tugr.global": 3402,
      "tugr.relative_strokes": 23.4681693,
      "tugr.country": 2991,
      "tugr.state": 698,
      "tugr.county": 32,
      "tugr.hometown": 9,
      "tugr.rounds": 54,
      "tugr.competitors_played": 99,
      "tugr.competitors_beaten": 22,
      "tugr.win_rate": 22.2
    },
    {
      "date": "2026-11-26",
      "jgs.rank_overall": 3317,
      "jgs.gross_scoring_average": 86.9,
      "jgs.class_rank": 797,
      "jgs.state_rank": 519,
      "jgs.state_class_rank": 115,
      "jgs.events": 10,
      "jgs.strength_of_tournaments": 94.7,
      "jgs.scoring_diff": 11.17,
      "tugr.global": 3402,
      "tugr.relative_strokes": 23.4681693,
      "tugr.country": 2991,
      "tugr.state": 698,
      "tugr.county": 32,
      "tugr.hometown": 9,
      "tugr.rounds": 54,
      "tugr.competitors_played": 99,
      "tugr.competitors_beaten": 22,
      "tugr.win_rate": 22.2
    },
    {
      "date": "2026-11-27",
      "jgs.rank_overall": 3317,
      "jgs.gross_scoring_average": 86.9,
      "jgs.class_rank": 797,
      "jgs.state_rank": 519,
      "jgs.state_class_rank": 115,
      "jgs.events": 10,
      "jgs.strength_of_tournaments": 94.7,
      "jgs.scoring_diff": 11.17,
      "tugr.global": 3402,
      "tugr.relative_strokes": 23.4681693,
      "tugr.country": 2991,
      "tugr.state": 698,
      "tugr.county": 32,
      "tugr.hometown": 9,
      "tugr.rounds": 54,
      "tugr.competitors_played": 99,
      "tugr.competitors_beaten": 22,
      "tugr.win_rate": 22.2
    },
    {
      "date": "2026-11-28",
      "jgs.rank_overall": 3187,
      "jgs.gross_scoring_average": 85.21,
      "jgs.class_rank": 769,
      "jgs.state_rank": 513,
      "jgs.state_class_rank": 115,
      "jgs.events": 11,
      "jgs.strength_of_tournaments": 96.01,
      "jgs.scoring_diff": 10.41,
      "tugr.global": 3319,
      "tugr.relative_strokes": 23.1768695,
      "tugr.country": 2906,
      "tugr.state": 688,
      "tugr.county": 31,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 112,
      "tugr.competitors_beaten": 29,
      "tugr.win_rate": 25.9
    },
    {
      "date": "2026-11-29",
      "jgs.rank_overall": 3187,
      "jgs.gross_scoring_average": 85.21,
      "jgs.class_rank": 769,
      "jgs.state_rank": 513,
      "jgs.state_class_rank": 115,
      "jgs.events": 11,
      "jgs.strength_of_tournaments": 96.01,
      "jgs.scoring_diff": 10.41,
      "tugr.global": 3319,
      "tugr.relative_strokes": 23.1768695,
      "tugr.country": 2906,
      "tugr.state": 688,
      "tugr.county": 31,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 112,
      "tugr.competitors_beaten": 29,
      "tugr.win_rate": 25.9
    },
    {
      "date": "2026-12-01",
      "jgs.rank_overall": 3187,
      "jgs.gross_scoring_average": 85.21,
      "jgs.class_rank": 769,
      "jgs.state_rank": 513,
      "jgs.state_class_rank": 115,
      "jgs.events": 11,
      "jgs.strength_of_tournaments": 96.01,
      "jgs.scoring_diff": 10.41,
      "tugr.global": 3319,
      "tugr.relative_strokes": 23.1768695,
      "tugr.country": 2906,
      "tugr.state": 688,
      "tugr.county": 31,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 112,
      "tugr.competitors_beaten": 29,
      "tugr.win_rate": 25.9,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-02",
      "jgs.rank_overall": 3187,
      "jgs.gross_scoring_average": 85.21,
      "jgs.class_rank": 769,
      "jgs.state_rank": 513,
      "jgs.state_class_rank": 115,
      "jgs.events": 11,
      "jgs.strength_of_tournaments": 96.01,
      "jgs.scoring_diff": 10.41,
      "tugr.global": 3319,
      "tugr.relative_strokes": 23.1768695,
      "tugr.country": 2906,
      "tugr.state": 688,
      "tugr.county": 31,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 112,
      "tugr.competitors_beaten": 29,
      "tugr.win_rate": 25.9,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-03",
      "jgs.rank_overall": 3187,
      "jgs.gross_scoring_average": 85.21,
      "jgs.class_rank": 769,
      "jgs.state_rank": 513,
      "jgs.state_class_rank": 115,
      "jgs.events": 11,
      "jgs.strength_of_tournaments": 96.01,
      "jgs.scoring_diff": 10.41,
      "tugr.global": 3319,
      "tugr.relative_strokes": 23.1768695,
      "tugr.country": 2906,
      "tugr.state": 688,
      "tugr.county": 31,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 112,
      "tugr.competitors_beaten": 29,
      "tugr.win_rate": 25.9,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-04",
      "jgs.rank_overall": 3187,
      "jgs.gross_scoring_average": 85.21,
      "jgs.class_rank": 769,
      "jgs.state_rank": 513,
      "jgs.state_class_rank": 115,
      "jgs.events": 11,
      "jgs.strength_of_tournaments": 96.01,
      "jgs.scoring_diff": 10.41,
      "tugr.global": 3319,
      "tugr.relative_strokes": 23.1768695,
      "tugr.country": 2906,
      "tugr.state": 688,
      "tugr.county": 31,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 112,
      "tugr.competitors_beaten": 29,
      "tugr.win_rate": 25.9,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-05",
      "jgs.rank_overall": 3187,
      "jgs.gross_scoring_average": 85.21,
      "jgs.class_rank": 769,
      "jgs.state_rank": 513,
      "jgs.state_class_rank": 115,
      "jgs.events": 11,
      "jgs.strength_of_tournaments": 96.01,
      "jgs.scoring_diff": 10.41,
      "tugr.global": 3319,
      "tugr.relative_strokes": 23.1768695,
      "tugr.country": 2906,
      "tugr.state": 688,
      "tugr.county": 31,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 112,
      "tugr.competitors_beaten": 29,
      "tugr.win_rate": 25.9,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-06",
      "jgs.rank_overall": 3187,
      "jgs.gross_scoring_average": 85.21,
      "jgs.class_rank": 769,
      "jgs.state_rank": 513,
      "jgs.state_class_rank": 115,
      "jgs.events": 11,
      "jgs.strength_of_tournaments": 96.01,
      "jgs.scoring_diff": 10.41,
      "tugr.global": 3317,
      "tugr.relative_strokes": 23.297113,
      "tugr.country": 2898,
      "tugr.state": 687,
      "tugr.county": 31,
      "tugr.hometown": 9,
      "tugr.rounds": 53,
      "tugr.competitors_played": 111,
      "tugr.competitors_beaten": 29,
      "tugr.win_rate": 26.1,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-08",
      "jgs.rank_overall": 3187,
      "jgs.gross_scoring_average": 85.21,
      "jgs.class_rank": 769,
      "jgs.state_rank": 513,
      "jgs.state_class_rank": 115,
      "jgs.events": 11,
      "jgs.strength_of_tournaments": 96.01,
      "jgs.scoring_diff": 10.41,
      "tugr.global": 3317,
      "tugr.relative_strokes": 23.297113,
      "tugr.country": 2898,
      "tugr.state": 687,
      "tugr.county": 31,
      "tugr.hometown": 9,
      "tugr.rounds": 53,
      "tugr.competitors_played": 111,
      "tugr.competitors_beaten": 29,
      "tugr.win_rate": 26.1,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-10",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3317,
      "tugr.relative_strokes": 23.297113,
      "tugr.country": 2898,
      "tugr.state": 687,
      "tugr.county": 31,
      "tugr.hometown": 9,
      "tugr.rounds": 53,
      "tugr.competitors_played": 111,
      "tugr.competitors_beaten": 29,
      "tugr.win_rate": 26.1,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-11",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3317,
      "tugr.relative_strokes": 23.297113,
      "tugr.country": 2898,
      "tugr.state": 687,
      "tugr.county": 31,
      "tugr.hometown": 9,
      "tugr.rounds": 53,
      "tugr.competitors_played": 111,
      "tugr.competitors_beaten": 29,
      "tugr.win_rate": 26.1,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-12",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3317,
      "tugr.relative_strokes": 23.297113,
      "tugr.country": 2898,
      "tugr.state": 687,
      "tugr.county": 31,
      "tugr.hometown": 9,
      "tugr.rounds": 53,
      "tugr.competitors_played": 111,
      "tugr.competitors_beaten": 29,
      "tugr.win_rate": 26.1,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-13",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3274,
      "tugr.relative_strokes": 23.086949599999997,
      "tugr.country": 2858,
      "tugr.state": 682,
      "tugr.county": 32,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 118,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 29.7,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-14",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3274,
      "tugr.relative_strokes": 23.086949599999997,
      "tugr.country": 2858,
      "tugr.state": 682,
      "tugr.county": 32,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 118,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 29.7,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-15",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3274,
      "tugr.relative_strokes": 23.086949599999997,
      "tugr.country": 2858,
      "tugr.state": 682,
      "tugr.county": 32,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 118,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 29.7,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-16",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3274,
      "tugr.relative_strokes": 23.086949599999997,
      "tugr.country": 2858,
      "tugr.state": 682,
      "tugr.county": 32,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 118,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 29.7,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-17",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3274,
      "tugr.relative_strokes": 23.086949599999997,
      "tugr.country": 2858,
      "tugr.state": 682,
      "tugr.county": 32,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 118,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 29.7,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-18",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3274,
      "tugr.relative_strokes": 23.086949599999997,
      "tugr.country": 2858,
      "tugr.state": 682,
      "tugr.county": 32,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 118,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 29.7,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-19",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3242,
      "tugr.relative_strokes": 22.115962,
      "tugr.country": 2837,
      "tugr.state": 686,
      "tugr.county": 30,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 118,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 29.7,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-20",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3221,
      "tugr.relative_strokes": 22.1027304,
      "tugr.country": 2817,
      "tugr.state": 671,
      "tugr.county": 29,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 118,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 29.7,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-21",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3221,
      "tugr.relative_strokes": 22.1027304,
      "tugr.country": 2817,
      "tugr.state": 671,
      "tugr.county": 29,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 118,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 29.7,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-22",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3221,
      "tugr.relative_strokes": 22.1027304,
      "tugr.country": 2817,
      "tugr.state": 671,
      "tugr.county": 29,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 118,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 29.7,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-23",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3221,
      "tugr.relative_strokes": 22.1027304,
      "tugr.country": 2817,
      "tugr.state": 671,
      "tugr.county": 29,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 118,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 29.7,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-24",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3221,
      "tugr.relative_strokes": 22.1027304,
      "tugr.country": 2817,
      "tugr.state": 671,
      "tugr.county": 29,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 118,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 29.7,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-25",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3221,
      "tugr.relative_strokes": 22.1027304,
      "tugr.country": 2817,
      "tugr.state": 671,
      "tugr.county": 29,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 118,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 29.7,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-26",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3221,
      "tugr.relative_strokes": 22.1027304,
      "tugr.country": 2817,
      "tugr.state": 671,
      "tugr.county": 29,
      "tugr.hometown": 9,
      "tugr.rounds": 55,
      "tugr.competitors_played": 118,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 29.7,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-27",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3216,
      "tugr.relative_strokes": 22.3856979,
      "tugr.country": 2812,
      "tugr.state": 668,
      "tugr.county": 29,
      "tugr.hometown": 9,
      "tugr.rounds": 53,
      "tugr.competitors_played": 115,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 30.4,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-28",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3216,
      "tugr.relative_strokes": 22.3856979,
      "tugr.country": 2812,
      "tugr.state": 668,
      "tugr.county": 29,
      "tugr.hometown": 9,
      "tugr.rounds": 53,
      "tugr.competitors_played": 115,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 30.4,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-29",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3216,
      "tugr.relative_strokes": 22.3856979,
      "tugr.country": 2812,
      "tugr.state": 668,
      "tugr.county": 29,
      "tugr.hometown": 9,
      "tugr.rounds": 53,
      "tugr.competitors_played": 115,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 30.4,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-30",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3216,
      "tugr.relative_strokes": 22.3856979,
      "tugr.country": 2812,
      "tugr.state": 668,
      "tugr.county": 29,
      "tugr.hometown": 9,
      "tugr.rounds": 53,
      "tugr.competitors_played": 115,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 30.4,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2026-12-31",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3216,
      "tugr.relative_strokes": 22.3856979,
      "tugr.country": 2812,
      "tugr.state": 668,
      "tugr.county": 29,
      "tugr.hometown": 9,
      "tugr.rounds": 53,
      "tugr.competitors_played": 115,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 30.4,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    },
    {
      "date": "2027-01-01",
      "jgs.rank_overall": 3115,
      "jgs.gross_scoring_average": 85.05,
      "jgs.class_rank": 747,
      "jgs.state_rank": 517,
      "jgs.state_class_rank": 116,
      "jgs.events": 9,
      "jgs.strength_of_tournaments": 96.47,
      "jgs.scoring_diff": 9.92,
      "tugr.global": 3216,
      "tugr.relative_strokes": 22.3856979,
      "tugr.country": 2812,
      "tugr.state": 668,
      "tugr.county": 29,
      "tugr.hometown": 9,
      "tugr.rounds": 53,
      "tugr.competitors_played": 115,
      "tugr.competitors_beaten": 35,
      "tugr.win_rate": 30.4,
      "jgh.rank_overall": 2707,
      "jgh.class_rank": 655,
      "jgh.state_rank": 592,
      "jgh.scoring_average": 84.44,
      "jgh.scoring_diff": 12.27,
      "jgh.tournaments": 27,
      "jgh.rounds": 36
    }
  ]
};
/* RANKINGS:END */

/* ==========================================================================
   Tournament results. Newest anywhere in the list is fine — they get sorted.
   Optional fields: tees, yardage, finish, par. Leave out what you do not know;
   the table prints a dash rather than a guess.
   `par` is the 18-hole course par. When present, the score cell also shows the
   round to par. Add it only where the number is confirmed; leave it out
   otherwise.
   A trailing "*" on a score marks an incomplete round: shown in the table,
   excluded from every average and chart.
   ========================================================================== */

const results = [
  {date:"2026-12-27", event:"HJGT Southwest Open — Talking Stick (Piipaash)", tour:"HJGT", score:"80", par:71, yardage:"5662", finish:"1st",
   notes:"Round 2 • WON, in a playoff on the 1st • 36-hole total 163 • no hole worse than bogey all day • birdie on the 358-yard 11th, index 8 with water down the whole left • first win of the season"},
  {date:"2026-12-26", event:"HJGT Southwest Open — Talking Stick (Piipaash)", tour:"HJGT", score:"83", par:71, yardage:"5662",
   notes:"Round 1 • 40 out, 43 back • birdie on the par-5 7th • 8 pars and 8 greens in regulation • 36-hole total 163, won in a playoff • par 71, 5,662 yds • first HJGT start",
   holePars: [4,4,3,4,4,4,5,4,3, 4,4,4,3,5,4,5,3,4],
   holes:    [4,5,4,4,6,4,4,5,4, 4,5,4,5,5,6,5,5,4]},
  {date:"2026-12-06", event:"Fairfield Junior Championship: 12–18", tour:"JGANC", score:"85", par:72, tees:"Gold", finish:"3rd",
   notes:"Round 2 • 36-hole total 164 (+20), 3rd of 7 in Girls 16-18 • nine pars, no birdies • the four par 3s cost +5 between them, as much as the ten par 4s • a 5 on the par-3 8th and a 6 on the par-3 12th were five of the thirteen over par • 164 against 163 at the same course and tees four weeks earlier",
   holePars: [5,4,3,5,4,4,4,3,4, 5,4,3,4,4,3,5,4,4],
   holes:    [6,4,3,6,5,5,5,5,4, 5,4,6,6,4,3,6,4,4]},
  {date:"2026-12-05", event:"Fairfield Junior Championship: 12–18", tour:"JGANC", score:"79", par:72, tees:"Gold",
   notes:"Round 1 • 40 out, 39 in • her first round in the 70s in a JGANC event • Gold tees 73.5/127 • lowest scoring differential on record • 80 here four weeks earlier",
   holePars: [5,4,3,5,4,4,4,3,4, 5,4,3,4,4,3,5,4,4]},
  {date:"2026-11-24", event:"Holiday Series I — Del Monte", tour:"JTNC", score:"84", par:72, tees:"White", yardage:"6085", finish:"DQ",
   notes:"Round 2 • 82 and 84 for a 36-hole total of 166, the two lowest rounds she has played at Del Monte — 201 for the same two days in 2025 • back nine 40 — her best nine at Del Monte: five pars, four bogeys, no doubles • disqualified under Rule 6.1b for playing from the wrong teeing area on one hole, where two tee boxes were both white; she played from the longer of the two • both rounds reported • 96 in the same event here last November",
   holePars: [5,4,4,3,4,3,4,4,5, 4,4,3,5,3,4,4,5,4],
   holes:    [7,4,5,3,4,4,6,5,6, 4,4,4,5,4,4,5,6,4]},
  {date:"2026-11-23", event:"Holiday Series I — Del Monte", tour:"JTNC", score:"82", par:72, tees:"White", yardage:"6085",
   notes:"Round 1 • lowest scoring differential on record at the time • two birdies, seven pars, nothing worse than a double all day • T17 of 34 after round one • 105 in the same event here last November, and 201 for the two days",
   holePars: [5,4,4,3,4,3,4,4,5, 4,4,3,5,3,4,4,5,4],
   holes:    [5,4,5,3,3,4,5,6,5, 4,5,4,4,3,4,5,7,6]},
  {date:"2026-11-21", event:"Central Valley Fall Local Tour — Swenson Park Golf Club", tour:"U.S. Kids Golf", score:"82", par:72, yardage:"5568", finish:"2nd",
   notes:"Girls 15-18 • 2nd of 3 • 43 out, 39 in • eagles on the par-5 12th and 17th, birdie on the par-5 10th • 3 under for holes 10–17 • par 5s played 4 under",
   holePars: [5,3,4,4,3,4,4,4,3, 5,4,5,3,4,4,4,5,4],
   holes:    [6,3,5,5,4,5,5,6,4, 4,5,3,3,4,5,4,3,8]},
  {date:"2026-11-08", event:"Paradise Valley Junior #4: 12–18", tour:"JGANC", score:"83", par:72, tees:"Gold", finish:"T6",
   notes:"Round 2 • 36-hole total 163, T6 of 9 in Girls 16-18 • back nine 38 (+2) with birdies on the 13th and a 2 on the par-3 15th, after a 45 on the front • best 36-hole total in a ranked event this year by 4 • 175 in the same event here last November",
   holePars: [5,4,3,5,4,4,4,3,4, 5,4,3,4,4,3,5,4,4],
   holes:    [5,6,5,6,4,6,5,4,4, 6,4,3,3,4,2,5,6,5]},
  {date:"2026-11-07", event:"Paradise Valley Junior #4: 12–18", tour:"JGANC", score:"80", par:72, tees:"Gold",
   notes:"Round 1 • Gold tees 73.5/127 • 11 pars, one hole worse than bogey all day • lowest round in a 36-hole ranked event this year • 88 in the same event here last November",
   holePars: [5,4,3,5,4,4,4,3,4, 5,4,3,4,4,3,5,4,4],
   holes:    [6,4,5,5,4,4,4,4,5, 5,5,3,5,4,3,5,4,5]},
  // Shotgun start from hole 3, so the round ran 3→18 then 1→2. The five holes
  // that had cost her most across three previous visits here — 3, 9, 12, 17
  // and 18 — played two under par between them.
  {date:"2026-11-02", event:"CIF NCS Division 1 Championship — Monarch Bay (Tony Lema)", tour:"High school", score:"77", par:71, tees:"Red", yardage:"5130", finish:"T16",
   notes:"T16 of a 158-player field • equals her career best on a full-length course • best at Monarch Bay by 4 • 3 birdies (3rd, 9th, 14th) • 8 pars • Red tees 69.8/119 • NorCal individual cut fell at 73, decided by a playoff",
   holePars: [4,4,4,3,5,4,3,4,4, 3,4,4,5,4,4,5,3,4],
   holes:    [5,5,3,3,6,5,4,6,3, 4,4,4,6,3,4,5,3,4]},
  {date:"2026-10-26", event:"CIF NCS Division II Championship / Individual Qualifier — Blue Rock Springs West", tour:"High school", score:"84", par:72, tees:"Red", yardage:"4988", finish:"T13",
   notes:"T13 of 111 • 10 pars, 15 holes at bogey or better • Red tees, 68.4/111 • qualified for the CIF NCS Division 1 Championship • 84 here vs 105 on the same course in 2024"},
  // Par-63 course (eleven par 3s). Counted in the 18-hole averages like any
  // other round; the par and to-par columns carry the context.
  // Tee comes from the verified Aug 26 2026 EBAL match card at this course:
  // White, par 31 / 2,109 yds over nine — half of White's par 63 / 4,505 yds.
  {date:"2026-10-19", event:"EBAL Championship — Dublin Ranch Golf Course", tour:"High school", score:"66", par:63, tees:"White", yardage:"4505", finish:"4th",
   notes:"4th of the full EBAL field • best round to par on record (+3) • par 63, eleven par 3s • White tees 66.8/110"},
  {date:"2026-10-11", event:"JGANC Monarch Bay — Round 2", tour:"JGANC", score:"88", par:72, tees:"White", yardage:"6004", finish:"4th", notes:"Round 2 • 42 out, 46 in • birdie on the 129-yard 10th • 36-hole total 176 (+32), 4th of 8 • White tees 74.9/132",
   holePars: [4,4,4,3,5,4,3,4,4, 3,4,5,5,4,4,5,3,4],
   holes:    [5,4,5,3,6,5,3,5,6, 2,4,7,6,5,6,6,5,5]},
  {date:"2026-10-10", event:"JGANC Monarch Bay — Round 1", tour:"JGANC", score:"88", par:72, tees:"White", yardage:"6004", finish:"T4", notes:"Round 1 • first time from the white tees (74.9/132) • 44 out, 44 in • 6 pars • par 4s cost +12 of the +16",
   holePars: [4,4,4,3,5,4,3,4,4, 3,4,5,5,4,4,5,3,4],
   holes:    [5,5,6,4,6,5,3,5,5, 4,4,6,5,6,4,5,3,7]},
  {date:"2026-10-04", event:"East Bay Fall Tour Championship — San Ramon Golf Club", tour:"U.S. Kids Golf", score:"78", par:72, yardage:"5611", finish:"2nd", notes:"Girls 15-18 • 14 pars • level through 8 • second-lowest round to par on record",
   holePars: [4,3,4,4,4,5,3,5,4, 4,4,4,5,3,5,4,3,4],
   holes:    [4,3,4,4,4,5,3,5,5, 4,4,7,6,3,5,5,3,4]},
  {date:"2026-10-03", event:"East Bay Fall Local Tour — San Ramon Golf Club", tour:"U.S. Kids Golf", score:"86", par:72, yardage:"5611", finish:"2nd", notes:"Girls 15-18 • 45 out, 41 in • birdie on 13 • 8 pars",
   holePars: [4,3,4,4,4,5,3,5,4, 4,4,4,5,3,5,4,3,4],
   holes:    [7,3,5,4,6,6,3,5,6, 4,4,4,4,3,6,5,4,7],
   holePutts:[4,null,null,null,null,null,null,null,null, null,null,null,null,null,null,null,null,null]},
  {date:"2026-09-27", event:"East Bay Fall Local Tour — Las Positas Golf Course", tour:"U.S. Kids Golf", score:"86", par:72, finish:"2nd", notes:"Girls 15-18 • Livermore • second of back-to-back tour days"},
  {date:"2026-09-26", event:"East Bay Fall Local Tour — Monarch Bay Golf Club", tour:"U.S. Kids Golf", score:"84", par:72, tees:"Green", yardage:"5502", finish:"3rd", notes:"Girls 15-18 • Green tees (71.6/127) • 42 out, 42 in • 10 pars, no holes worse than double",
   holePars:[4,4,4,3,5,4,3,4,4, 3,4,5,5,4,4,5,3,4],
   holes:   [4,6,6,3,5,5,3,4,6, 3,5,6,5,4,5,5,5,4]},
  {date:"2026-09-19", event:"East Bay Fall Local Tour — Paradise Valley Golf Course", tour:"U.S. Kids Golf", score:"77", par:72, finish:"1st", notes:"Girls 15-18 • best round to par on a full-length par-72 course"},
  {date:"2026-09-12", event:"East Bay Fall Local Tour — Napa Golf Course at Kennedy Park", tour:"U.S. Kids Golf", score:"88", par:72, tees:"Gold", yardage:"5595", finish:"2nd", notes:"First visit • 42 out, 46 in • par on the 130-yard 4th"},
  {date:"2026-09-06", event:"San Ramon Junior Series #2 — San Ramon Golf Club", tour:"JGANC", score:"82", par:73, tees:"Red", notes:"Round 2 • 39 out, 43 in • birdie on 8 • 173 total",
   holePars:[4,3,4,5,4,5,3,5,4, 4,4,4,5,3,5,4,3,4],
   holes:   [4,4,4,5,5,5,3,4,5, 5,4,6,6,3,5,6,3,5]},
  {date:"2026-09-05", event:"San Ramon Junior Series #2 — San Ramon Golf Club", tour:"JGANC", score:"91", par:73, tees:"Red", notes:"Round 1 • 45 out, 46 in • 173 total"},
  {date:"2026-08-23", event:"Shoreline Golf Links", tour:"U.S. Kids Golf", score:"79", finish:"1st", notes:"40–39 • 1 birdie • 10 pars • 2 doubles"},
  {date:"2026-08-16", event:"Moffett Field", tour:"U.S. Kids Golf", score:"81", notes:"Peninsula Fall 2026"},
  {date:"2026-08-15", event:"Moffett Field", tour:"U.S. Kids Golf", score:"88", notes:"Peninsula Fall 2026"},
  {date:"2026-08-09", event:"Coyote Creek", tour:"U.S. Kids Golf", score:"79", finish:"1st", notes:"Peninsula Fall 2026"},
  {date:"2026-08-06", event:"San Leandro City Junior Championship", tour:"JGANC", score:"85", notes:"Round 1"},
  {date:"2026-08-05", event:"Mountain View Fall Series #1 — Shoreline", tour:"JGANC", score:"83", finish:"3rd", notes:"Round 2 • 167 total"},
  {date:"2026-08-04", event:"Mountain View Fall Series #1 — Shoreline", tour:"JGANC", score:"84", tees:"White", yardage:"6080", finish:"3rd", notes:"Round 1 • 167 total"},
  {date:"2026-07-29", event:"Metropolitan Golf Links", tour:"JGANC", score:"84", tees:"Blue/White combo", notes:""},
  {date:"2026-07-24", event:"98th San Francisco Junior", tour:"JGANC", score:"89", notes:"Round 2"},
  {date:"2026-07-23", event:"98th San Francisco Junior", tour:"JGANC", score:"81", notes:"Round 1"},
  {date:"2026-07-15", event:"90th East Bay Junior Championship", tour:"JGANC", score:"85", notes:"Round 2"},
  {date:"2026-07-14", event:"90th East Bay Junior Championship", tour:"JGANC", score:"90", notes:"Round 1"},
  {date:"2026-01-18", event:"Paradise Valley", tour:"Junior tournament", score:"88", notes:"Round 2"},
  {date:"2026-01-17", event:"Paradise Valley", tour:"Junior tournament", score:"84", notes:"Round 1"},
  {date:"2025-12-23", event:"Shoreline Holiday Classic", tour:"JGANC", score:"86", notes:"Round 2"},
  {date:"2025-12-22", event:"Shoreline Holiday Classic", tour:"JGANC", score:"88", notes:"Round 1"},
  {date:"2025-12-07", event:"DeChambeau Junior (Team Qualifier #1)", tour:"JGANC", score:"84", finish:"9th", notes:"Round 2 • 167 total"},
  {date:"2025-12-06", event:"DeChambeau Junior (Team Qualifier #1)", tour:"JGANC", score:"83", yardage:"5481", finish:"9th", notes:"Round 1 • 167 total"},
  {date:"2025-11-25", event:"Del Monte", tour:"JTNC", score:"96", notes:"Round 2 • 201 total"},
  {date:"2025-11-24", event:"Del Monte", tour:"JTNC", score:"105", notes:"Round 1"},
  {date:"2025-11-22", event:"Peninsula Tour Championship — Baylands Golf Links", tour:"U.S. Kids Golf", score:"87", par:72, finish:"1st", notes:"Girls 15-18 • season tour championship"},
  {date:"2025-11-09", event:"Fairfield Junior Series #4 — Paradise Valley", tour:"JGANC", score:"87", notes:"Round 2"},
  {date:"2025-11-08", event:"Fairfield Junior Series #4 — Paradise Valley", tour:"JGANC", score:"88", finish:"14th", notes:"Round 1 • 175 total"},
  {date:"2025-10-25", event:"Peninsula Local Tour — San Ramon Golf Club", tour:"U.S. Kids Golf", score:"80", par:72, finish:"1st", notes:"Girls 15-18"},
  {date:"2025-11-03", event:"NCS Division I Championship", tour:"High school", score:"77", notes:"Low score for Foothill by 13 strokes • team 446 • 5 off the individual winner"},
  {date:"2025-10-01", event:"EBAL Championship — Dublin Ranch", tour:"High school", score:"77", par:63, tees:"White", yardage:"4505", notes:"Par-63 layout — eleven par 3s • White tees 66.8/110"},
  {date:"2025-09-07", event:"Silicon Valley Autumn Series #1 — Bay View", tour:"JGANC", score:"95", notes:"Round 2"},
  {date:"2025-09-06", event:"Silicon Valley Autumn Series #1 — Bay View", tour:"JGANC", score:"91", notes:"Round 1"},
  {date:"2025-08-24", event:"Fairfield Junior Series #3 — Rancho Solano", tour:"JGANC", score:"81", notes:"Round 2"},
  {date:"2025-08-23", event:"Fairfield Junior Series #3 — Rancho Solano", tour:"JGANC", score:"90", notes:"Round 1"},
  {date:"2025-08-17", event:"Shoreline Golf Links", tour:"JGANC", score:"92", notes:""},
  {date:"2025-08-16", event:"Mountain View Junior Series #4 — Shoreline", tour:"JGANC", score:"89", notes:""},
  {date:"2025-08-07", event:"Srixon Cup @ The Yard Series #3 — Bay View", tour:"JGANC", score:"91", notes:"Round 2"},
  {date:"2025-08-06", event:"Srixon Cup @ The Yard Series #3 — Bay View", tour:"JGANC", score:"87", notes:"Round 1"},
  {date:"2025-08-05", event:"Diablo Creek", tour:"JGANC", score:"90", notes:"Round 2"},
  {date:"2025-08-04", event:"Diablo Creek", tour:"JGANC", score:"85", notes:"Round 1"},
  {date:"2025-07-30", event:"Santa Teresa", tour:"JGANC", score:"86", notes:"Round 2"},
  {date:"2025-07-29", event:"Santa Teresa", tour:"JGANC", score:"90", notes:"Round 1"},
  {date:"2025-07-21", event:"Spring Valley", tour:"JGANC", score:"84", notes:""},
  {date:"2025-07-19", event:"Las Positas", tour:"JGANC", score:"83", notes:""},
  {date:"2025-07-17", event:"Bay View", tour:"JGANC", score:"93", notes:"Round 2"},
  {date:"2025-07-16", event:"Bay View", tour:"JGANC", score:"92", notes:"Round 1"},
  {date:"2025-06-25", event:"Bay View", tour:"JGANC", score:"105", notes:"Round 2"},
  {date:"2025-06-24", event:"Bay View", tour:"JGANC", score:"101", notes:"Round 1"},
  {date:"2025-06-08", event:"Bay View", tour:"JGANC", score:"97", notes:""},
  {date:"2025-06-07", event:"Coyote Creek", tour:"JGANC", score:"91", notes:""},
  {date:"2025-05-18", event:"Coyote Creek Golf Club — Tour Championship", tour:"U.S. Kids Golf", score:"89", finish:"2nd", notes:"Tour Championship"},
  {date:"2025-05-10", event:"Baylands Golf Links", tour:"U.S. Kids Golf", score:"102", finish:"3rd", notes:""},
  {date:"2025-05-04", event:"The Club at Moffett Field", tour:"U.S. Kids Golf", score:"89", finish:"2nd", notes:"Round 2"},
  {date:"2025-05-03", event:"The Club at Moffett Field", tour:"U.S. Kids Golf", score:"87", finish:"2nd", notes:"Round 1"},
  {date:"2025-04-21", event:"Bay View", tour:"JGANC", score:"89", notes:""},
  {date:"2025-04-19", event:"East Bay Tour Championship — San Ramon Golf Club", tour:"U.S. Kids Golf", score:"94", par:72, finish:"5th", notes:"Girls 15-18"},
  {date:"2025-04-13", event:"Diablo Creek", tour:"JGANC", score:"90", notes:""},
  {date:"2025-03-30", event:"Shoreline Golf Links", tour:"JGANC", score:"104", notes:""},
  {date:"2025-03-23", event:"Blue Rock Springs West", tour:"JGANC", score:"96", notes:""},
  {date:"2025-02-02", event:"Teen Series — San Ramon Golf Club", tour:"U.S. Kids Golf", score:"108", par:72, finish:"28th", notes:"Round 2 of a 27-hole event • Girls 13-18 • round 1 was a 9-hole 51"},
  {date:"2025-03-15", event:"Las Positas", tour:"JGANC", score:"89", notes:""},
  {date:"2024-10-28", event:"Shoreline Golf Links", tour:"U.S. Kids Golf", score:"104", notes:"Round 2"},
  {date:"2024-10-27", event:"Shoreline Golf Links", tour:"U.S. Kids Golf", score:"105", notes:"Round 1"},
  {date:"2024-09-29", event:"San Ramon Golf Club", tour:"U.S. Kids Golf", score:"93", par:72, finish:"6th", notes:"East Bay Local Tour • Girls 13-14"},
  {date:"2024-09-28", event:"Monarch Bay Golf Club", tour:"U.S. Kids Golf", score:"100", par:72, finish:"4th", notes:"East Bay Local Tour • Girls 13-14"},
  {date:"2024-09-15", event:"Paradise Valley Golf Course", tour:"U.S. Kids Golf", score:"108", par:72, finish:"4th", notes:"East Bay Local Tour • Girls 13-14"},
  {date:"2024-09-08", event:"Blue Rock Springs West", tour:"U.S. Kids Golf", score:"105", notes:"Round 2"},
  {date:"2024-09-07", event:"Blue Rock Springs West", tour:"U.S. Kids Golf", score:"109", notes:"Round 1"},
  {date:"2024-08-24", event:"San Ramon Golf Club", tour:"U.S. Kids Golf", score:"101", notes:"San Francisco Local Tour"},
  {date:"2024-08-17", event:"Coyote Creek Golf Club", tour:"U.S. Kids Golf", score:"113", notes:"San Francisco Local Tour"},
  {date:"2024-08-05", event:"Presidio Golf Course", tour:"U.S. Kids Golf", score:"114", notes:"San Francisco Local Tour"},
  {date:"2024-05-25", event:"Monarch Bay Golf Club", tour:"U.S. Kids Golf", score:"120", par:72, finish:"8th", notes:"East Bay Local Tour • Girls 13-14 • earliest round on record"},
];

/* ==========================================================================
   High school matches — 9 holes.
   These are kept in their own array on purpose. A 9-hole 38 is not comparable
   to an 18-hole 79, so these never enter the 18-hole averages, the career low,
   or either chart. They get their own section and their own average.

   `date` is optional here: EBAL match dates were not recorded, so the section
   presents the season as a block rather than inventing dates. Add a date to a
   row and it will display; leave it out and the row still counts.
   `par` is the 9-hole par for the tees played — omit it if you are unsure and
   the row prints a dash rather than a wrong number over par.
   `verified` records whether a score came from a scorecard or from the season
   spreadsheet. Informational only; it does not affect the page.
   `datePrecision:"month"` means the day is not trusted — these dates came from
   Google Photos sync times, not from the scorecards — so the page prints only
   the month while still using the full date to sort. Remove that key on any
   row once you have confirmed the real match date.
   ========================================================================== */

const matches = [
  {date:"2026-10-14", event:"Ruby Hill Golf Club", score:41, par:36, notes:"EBAL match at Amador Valley • 5 pars • +2 through 6 • 4·5·4·5·4·3·5·5·6", verified:true},
  {date:"2026-10-07", event:"Castlewood Country Club", score:41, par:37, notes:"EBAL match vs. Dougherty Valley • level par through 6 • double on 7", verified:true},
  {date:"2026-09-24", event:"Callippe Preserve Golf Course", score:36, par:36, notes:"Level par • 2 birdies, 5 pars • 4·3·5·3·5·3·4·3·6", verified:true},
  {date:"2026-09-23", event:"Boundary Oaks Golf Course", score:41, notes:"EBAL match at Carondelet", verified:true},
  {date:"2026-09-02", event:"Crow Canyon Country Club", score:41, par:34, notes:"4·5·5·4·4·6·5·3·5", verified:true},
  {date:"2026-08-26", event:"Dublin Ranch Golf Course", score:34, par:31, tees:"White", yardage:"2109", notes:"4·4·2·3·6·3·4·4·4", verified:true},
  {date:"2025-09-28", datePrecision:"month", event:"The Bridges Golf Club", score:43, par:38, notes:"4·7·4·5·4·5·4·6·4", verified:true},
  {date:"2025-09-21", datePrecision:"month", event:"Dublin Ranch Golf Course", score:35, verified:false},
  {date:"2025-09-14", datePrecision:"month", event:"Crow Canyon Country Club", score:38, par:34, notes:"5·6·5·4·4·3·4·3·4", verified:true},
  {date:"2025-09-09", datePrecision:"month", event:"Ruby Hill Golf Club", score:36, verified:false},
];

matches.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

const matchSeason = {
  label: "High school match play",
  window: "2025–2026 seasons",
};

/* One entry per event. U.S. Kids local-tour stops are separate one-day events
   with their own registration and deadlines, so two stops at the same course on
   back-to-back days are two rows, not one date range. Only genuine multi-day
   tournaments (the JGANC events below) use a date range. */
/* League matches are tagged tour:"High school". Set config.showLeagueMatches
   to false to hide them and leave only tournaments and championships. */
const schedule = [
  {sortDate:"2026-09-02", date:"Sep 2, 2026", event:"EBAL match vs. San Ramon Valley (home)", tour:"High school", venue:"League match", status:"Scheduled"},
  {sortDate:"2026-09-05", endDate:"2026-09-06", date:"Sep 5–6, 2026", event:"San Ramon Junior Series #2: 12–18", tour:"JGANC", venue:"San Ramon Golf Club", status:"Confirmed"},
  {sortDate:"2026-09-09", date:"Sep 9, 2026", event:"EBAL match at California (away)", tour:"High school", venue:"League match", status:"Scheduled"},
  {sortDate:"2026-09-12", date:"Sep 12, 2026", event:"East Bay Fall Local Tour", tour:"U.S. Kids Golf", venue:"Napa Golf Course at Kennedy Park", status:"Registered"},
  {sortDate:"2026-09-16", date:"Sep 16, 2026", event:"EBAL match at Granada (away)", tour:"High school", venue:"League match", status:"Scheduled"},
  {sortDate:"2026-09-19", date:"Sep 19, 2026", event:"East Bay Fall Local Tour", tour:"U.S. Kids Golf", venue:"Paradise Valley Golf Course, Fairfield", status:"Registered"},
  {sortDate:"2026-09-23", date:"Sep 23, 2026", event:"EBAL match at Carondelet (away)", tour:"High school", venue:"Boundary Oaks Golf Course, Walnut Creek", status:"Scheduled"},
  {sortDate:"2026-09-24", date:"Sep 24, 2026", event:"EBAL match vs. Livermore (home)", tour:"High school", venue:"Callippe Preserve Golf Course, Pleasanton", status:"Scheduled"},
  {sortDate:"2026-10-07", date:"Oct 7, 2026", event:"EBAL match vs. Dougherty Valley (home)", tour:"High school", venue:"League match", status:"Scheduled"},
  {sortDate:"2026-10-10", endDate:"2026-10-11", date:"Oct 10–11, 2026", event:"JGANC Monarch Bay", tour:"JGANC", venue:"Monarch Bay Golf Club, San Leandro", status:"Registered"},
  {sortDate:"2026-10-14", date:"Oct 14, 2026", event:"EBAL match at Amador Valley (away)", tour:"High school", venue:"League match", status:"Scheduled"},
  {sortDate:"2026-10-19", date:"Oct 19, 2026", event:"EBAL Championship", tour:"High school", venue:"Dublin Ranch Golf Course, Dublin — par 63, eleven par 3s", status:"Championship"},
  // The 2026 high-school season closed with the CIF NCS Division 1
  // Championship on Nov 2. That row and the Division II qualifier have been
  // removed, along with the NorCal (Nov 9) and State (Nov 18) entries that
  // were contingent on advancing. The played rounds live in `results`.
  {sortDate:"2026-11-07", endDate:"2026-11-08", date:"Nov 7–8, 2026", event:"Paradise Valley Junior #4: 12–18", tour:"JGANC", venue:"Paradise Valley", status:"Confirmed"},
  {sortDate:"2026-12-05", endDate:"2026-12-06", date:"Dec 5–6, 2026", event:"Fairfield Junior Championship: 12–18", tour:"JGANC", venue:"Paradise Valley, Fairfield", status:"Registered"},
  {sortDate:"2026-12-26", endDate:"2026-12-27", date:"Dec 26–27, 2026", event:"Southwest Open at Talking Stick", tour:"HJGT", venue:"Talking Stick Golf Club, Scottsdale, AZ", status:"Registered"},
  {sortDate:"2027-01-09", endDate:"2027-01-10", date:"Jan 9–10, 2027", event:"Sunday Swing Golf Performance Junior #1", tour:"JGANC", venue:"Bing Maloney Golf Course, Sacramento", status:"Registered"},
  {sortDate:"2027-01-16", endDate:"2027-01-17", date:"Jan 16–17, 2027", event:"Teen Series: Girls 12–18", tour:"U.S. Kids Golf", venue:"Coyote Creek Golf Club (Valley), Morgan Hill", status:"Registered"},
  {sortDate:"2027-01-23", endDate:"2027-01-24", date:"Jan 23–24, 2027", event:"Haggin Oaks Junior (Team Qualifier #1)", tour:"JGANC", venue:"Haggin Oaks MacKenzie, Sacramento", status:"Registered"},
  {sortDate:"2027-01-30", endDate:"2027-01-31", date:"Jan 30–31, 2027", event:"Teen Series: Girls 12–18", tour:"U.S. Kids Golf", venue:"Baylands Golf Links, Palo Alto", status:"Registered"},
  {sortDate:"2027-02-13", endDate:"2027-02-14", date:"Feb 13–14, 2027", event:"Rancho Murieta Junior (Team Qualifier #2)", tour:"JGANC", venue:"Rancho Murieta CC North, Rancho Murieta", status:"Registered"},
  {sortDate:"2027-02-20", endDate:"2027-02-21", date:"Feb 20–21, 2027", event:"Teen Series: Girls 12–18", tour:"U.S. Kids Golf", venue:"Swenson Park Golf Club, Stockton", status:"Registered"},
];

/* Sorted by sortDate (the first day of the event) so a new entry can be pasted
   anywhere in the list above and still land in the right place. `date` is the
   display string; `sortDate` is never shown. */
schedule.sort((a, b) => String(a.sortDate || "").localeCompare(String(b.sortDate || "")));

/* ==========================================================================
   Helpers
   ========================================================================== */

const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[ch]));

const $ = id => document.getElementById(id);

const numericScore = score => {
  const match = String(score).match(/\d+/);
  return match ? Number(match[0]) : null;
};

const mean = values => values.reduce((a, b) => a + b, 0) / values.length;

const prettyDate = value =>
  new Date(value + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

function setText(id, value) {
  const el = $(id);
  if (el) el.textContent = value;
}

/* Guard against the same round being entered twice under two event names.
   Keeps the entry with the more specific event title. */
function dedupe(rows) {
  const byKey = new Map();
  rows.forEach(row => {
    const key = `${row.date}|${numericScore(row.score)}`;
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, row);
      return;
    }
    const keep = row.event.length > existing.event.length ? row : existing;
    byKey.set(key, keep);
    console.warn(`Duplicate round collapsed for ${row.date}: kept "${keep.event}".`);
  });
  return [...byKey.values()];
}

const allRounds = dedupe(results).sort((a, b) => b.date.localeCompare(a.date));

/* Rounds that count toward averages: complete, numeric, and played to a
   comparable par. Rounds flagged excludeFromAverages (e.g. par-63 high school
   championships) still appear in the results table but never enter the
   averages, the career low, the season ladder or either chart. */
const countingRounds = allRounds
  .filter(r => !r.excludeFromAverages)
  .filter(r => !String(r.score).includes("*"))
  .map(r => ({ ...r, value: numericScore(r.score) }))
  .filter(r => Number.isFinite(r.value))
  .sort((a, b) => a.date.localeCompare(b.date));

const stats = (() => {
  const values = countingRounds.map(r => r.value);
  const bySeason = {};
  countingRounds.forEach(r => {
    const year = r.date.slice(0, 4);
    (bySeason[year] ||= []).push(r.value);
  });
  const seasons = Object.keys(bySeason).sort();
  const last = n => values.slice(-n);
  return {
    bySeason,
    seasons,
    total: values.length,
    careerLow: Math.min(...values),
    last5: last(5),
    last10: last(10),
    currentSeason: seasons[seasons.length - 1],
    sub80: values.filter(v => v <= 80).length,
    sub86: values.filter(v => v <= 85).length,
    firstSeasonAvg: mean(bySeason[seasons[0]]),
    currentSeasonAvg: mean(bySeason[seasons[seasons.length - 1]]),
  };
})();

/* ==========================================================================
   Hero, snapshot, stroke ladder
   ========================================================================== */

function renderHero() {
  const improvement = stats.firstSeasonAvg - stats.currentSeasonAvg;
  setText("heroDelta", improvement.toFixed(1));
  setText("heroSub80Count", stats.sub80);
  setText("heroCareerLow", stats.careerLow);   // was hardcoded; must track the data

  const seasonAverages = stats.seasons.map(year => ({ year, avg: mean(stats.bySeason[year]), n: stats.bySeason[year].length }));
  const worst = Math.max(...seasonAverages.map(s => s.avg));
  const best = Math.min(...seasonAverages.map(s => s.avg));
  const span = Math.max(worst - best, 1);

  $("strokeLadder").innerHTML = seasonAverages.map(season => {
    // Bar length is proportional to the improvement, not to the raw score.
    const width = 24 + ((worst - season.avg) / span) * 72;
    return `
      <div class="rung">
        <span class="rung-year">${esc(season.year)}</span>
        <span class="rung-bar" style="width:${width.toFixed(1)}%"></span>
        <span class="rung-avg">${season.avg.toFixed(1)}</span>
        <span class="rung-n">${season.n} rds</span>
      </div>`;
  }).join("");

  setText("ladderNote", `${improvement.toFixed(1)} strokes of scoring average removed between ${stats.seasons[0]} and ${stats.currentSeason}.`);

  setText("snapLast10", mean(stats.last10).toFixed(1));
  setText("snapSeason", stats.currentSeasonAvg.toFixed(1));
  setText("snapLow", stats.careerLow);
  setText("snapRounds", stats.total);
  setText("lastUpdated", prettyDate(countingRounds[countingRounds.length - 1].date));
}

/* ==========================================================================
   Verification links — only what actually exists
   ========================================================================== */

function renderQuickLinks() {
  const links = [
    { url: config.jgsProfileUrl, label: "Junior Golf Scoreboard", sub: "Verify ranking ↗" },
    { url: config.tugrProfileUrl, label: "TUGR rankings", sub: "Open TUGR profile ↗" },
    { url: config.jghProfileUrl, label: "Junior Golf Hub", sub: "Verify ranking ↗" },
    { url: config.ncsaProfileUrl, label: "NCSA profile", sub: "Open NCSA ↗" },
    { url: config.priorityStatusUrl, label: "U.S. Kids priority status", sub: "Verify status ↗" },
    ...(config.press || []).filter(p => p.url).map(p => ({ url: p.url, label: p.label, sub: `${p.source} ↗` })),
    { url: config.swingVideoUrl, label: "Swing video", sub: "Watch ↗" },
    { url: config.resumeUrl, label: "Golf resume", sub: "Download PDF ↗" },
  ].filter(link => link.url);

  const container = $("quickLinks");
  if (!links.length) {
    container.hidden = true;
    return;
  }
  container.style.setProperty("--link-count", Math.min(links.length, 4));
  container.innerHTML = links.map(link => `
    <a class="link-card" href="${esc(link.url)}" target="_blank" rel="noopener">
      ${esc(link.label)}<span>${esc(link.sub)}</span>
    </a>`).join("");
}

/* ==========================================================================
   Results table + CSV export
   ========================================================================== */

const toPar = r => {
  const n = numericScore(r.score);
  return Number.isFinite(r.par) && Number.isFinite(n) && !String(r.score).includes("*")
    ? n - r.par
    : null;
};

const toParText = v => (v > 0 ? `+${v}` : v === 0 ? "E" : String(v));

const toParBadge = r => {
  const v = toPar(r);
  return v === null ? "" : `<span class="to-par">${esc(toParText(v))}</span>`;
};

let activeFilter = "all";

function renderResults(filter = activeFilter) {
  activeFilter = filter;
  const rows = allRounds.filter(r => filter === "all" || r.date.startsWith(filter));
  const body = $("resultsBody");

  if (!rows.length) {
    body.innerHTML = `<tr><td colspan="7">No rounds logged for this season yet.</td></tr>`;
    setText("resultsCount", "");
    return;
  }

  body.innerHTML = rows.map(r => {
    const tees = [r.tees, r.yardage ? `${r.yardage} yds` : ""].filter(Boolean).join(" • ");
    const incomplete = String(r.score).includes("*");
    return `
      <tr${incomplete ? ' class="row-incomplete"' : ""}>
        <td class="cell-date">${esc(prettyDate(r.date))}</td>
        <td><strong>${esc(r.event)}</strong></td>
        <td>${esc(r.tour)}</td>
        <td class="cell-muted">${esc(tees) || "—"}</td>
        <td class="score">${esc(r.score)}${toParBadge(r)}</td>
        <td>${r.finish ? `<span class="finish">${esc(r.finish)}</span>` : "—"}</td>
        <td class="cell-muted">${esc(r.notes) || "—"}</td>
      </tr>`;
  }).join("");

  const counting = rows.filter(r => !r.excludeFromAverages && !String(r.score).includes("*"));
  const avg = counting.length ? mean(counting.map(r => numericScore(r.score))).toFixed(1) : "—";
  setText("resultsCount", filter === "all"
    ? `${counting.length} counting rounds since ${stats.seasons[0]} • career scoring average ${avg}`
    : `${counting.length} counting rounds in ${filter} • scoring average ${avg}`);
}

function downloadCsv() {
  const header = ["Date", "Event", "Tour", "Tees", "Yardage", "Score", "Par", "To par", "Finish", "Notes"];
  const cell = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [header.join(",")].concat(
    allRounds.map(r => {
      const v = toPar(r);
      return [r.date, r.event, r.tour, r.tees, r.yardage, r.score, r.par, v === null ? "" : toParText(v), r.finish, r.notes].map(cell).join(",");
    })
  );
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "neha-baldawa-tournament-results.csv";
  a.click();
  URL.revokeObjectURL(url);
}

/* ==========================================================================
   Schedule, profile, academics, highlights
   ========================================================================== */

function renderSchedule() {
  // Events that have finished drop off automatically, so the section never
  // advertises a date that has already passed. endDate covers multi-day events.
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = schedule.filter(item => (item.endDate || item.sortDate) >= today);

  const shown = config.showLeagueMatches
    ? upcoming
    : upcoming.filter(item => item.status !== "Scheduled");

  if (!shown.length) {
    $("schedule").hidden = true;
    return;
  }
  $("scheduleGrid").innerHTML = shown.map(item => `
    <article class="schedule-card">
      <div class="schedule-date">${esc(item.date)}</div>
      <h3>${esc(item.event)}</h3>
      <p>${esc(item.venue)} • ${esc(item.tour)}</p>
      <span class="badge">${esc(item.status)}</span>
    </article>`).join("");
}

function renderDetailList(id, rows) {
  const el = $(id);
  if (!el) return;
  el.innerHTML = rows
    .filter(([, value]) => value)
    .map(([label, value, note]) => `
      <div>
        <dt>${esc(label)}</dt>
        <dd>${esc(value)}${note ? `<span class="dd-note">${esc(note)}</span>` : ""}</dd>
      </div>`).join("");
}

function renderDevelopmentFocus() {
  const el = $("developmentFocus");
  if (!el) return;

  const injury = config.mentionInjury
    ? "She returned to competition in 2025 after six months out with a wrist injury, and has been building competitive volume back since. "
    : "";

  el.innerHTML = `
    <p>${injury}She has been competing on the U.S. Kids local tours through 2026, winning at Coyote Creek
      and Shoreline this August and reaching Level 8 priority status. Those wins open entry into stronger
      fields, and the next step is 36-hole regional events on full-length courses.</p>
    <p>On the golf itself: cutting penalty strokes and double bogeys, tightening putting through the L.A.B.
      method, and holding backswing length under pressure.</p>`;
}

function renderProfile() {
  renderDetailList("profileDetails", [
    ["Graduation year", config.gradYear],
    ["High school", config.school],
    ["Location", config.location],
    ["Team", config.team],
    ["Handedness", config.handedness],
    ["Height", config.heightFtIn],
    ["Driver carry", config.driverCarryYds ? `${config.driverCarryYds} yds` : ""],
    ["Primary tours", config.tours],
    ["U.S. Kids priority status", config.priorityStatus && config.priorityStatus.level
      ? `Level ${config.priorityStatus.level} (${config.priorityStatus.division})`
      : ""],
    ["Scoring average, last 10", mean(stats.last10).toFixed(1)],
    ["Rounds logged", `${stats.total} tournament rounds since ${stats.seasons[0]}`],
  ]);

  renderDetailList("academicDetails", [
    ["School", config.school],
    ["Class", config.gradYear],
    ["GPA", config.gpaUnweighted, config.gpaNote],
    ["SAT", config.sat, config.satNote],
    ["Coursework", config.coursework],
    ["Certifications", config.certifications],
    ["Intended major", config.intendedMajor],
  ]);
}

const prettyMonth = value =>
  new Date(value + "T12:00:00").toLocaleDateString("en-US", { month: "short", year: "numeric" });

const matchDate = m => {
  if (!m.date) return "—";
  return m.datePrecision === "month" ? prettyMonth(m.date) : prettyDate(m.date);
};

/* Optional one-line context under the career chart (config.timelineNote).
   Empty or missing = nothing renders. */
function renderTimelineNote() {
  const el = $("timelineNote");
  if (!el) return;
  const text = (config.timelineNote || "").trim();
  el.hidden = !text;
  el.textContent = text;
}

function renderMatches() {
  const section = $("matches");
  const navLink = document.querySelector('[data-nav="matches"]');
  if (!matches.length) {
    section.hidden = true;
    if (navLink) navLink.remove();
    return;
  }
  section.hidden = false;

  const scores = matches.map(m => m.score);
  const withPar = matches.filter(m => Number.isFinite(m.par));

  const dated = matches.filter(m => m.date).map(m => m.date).sort();
  const anyApprox = matches.some(m => m.datePrecision === "month");
  const span = !dated.length
    ? matchSeason.window
    : anyApprox
      ? (prettyMonth(dated[0]) === prettyMonth(dated[dated.length - 1])
          ? prettyMonth(dated[0])
          : `${prettyMonth(dated[0])} to ${prettyMonth(dated[dated.length - 1])}`)
      : `${prettyDate(dated[0])} to ${prettyDate(dated[dated.length - 1])}`;
  setText("matchIntro",
    `${matches.length} nine-hole high school matches, ${span}, averaging ${mean(scores).toFixed(1)}. ` +
    `Nine-hole scores are excluded from every 18-hole average and chart on this page.`);

  $("matchBody").innerHTML = matches.map(m => {
    const toPar = Number.isFinite(m.par) ? (m.score - m.par) : null;
    const toParText = toPar === null ? "—" : (toPar > 0 ? `+${toPar}` : toPar === 0 ? "E" : String(toPar));
    return `
      <tr>
        <td class="cell-date">${esc(matchDate(m))}</td>
        <td><strong>${esc(m.event)}</strong></td>
        <td class="cell-muted">${esc([m.tees, m.yardage ? m.yardage + " yds" : ""].filter(Boolean).join(" • ")) || "—"}</td>
        <td class="score">${esc(m.score)}</td>
        <td class="cell-muted">${Number.isFinite(m.par) ? esc(m.par) : "—"}</td>
        <td><span class="finish">${esc(toParText)}</span></td>
        <td class="cell-muted">${esc(m.notes) || "—"}</td>
      </tr>`;
  }).join("");

  setText("matchAvg", mean(scores).toFixed(1));
  setText("matchLow", Math.min(...scores));
  if (withPar.length) {
    const best = withPar.reduce((a, b) => (a.score - a.par <= b.score - b.par ? a : b));
    setText("matchBestPar", `+${best.score - best.par}`);
    setText("matchBestParLabel", `Best round vs. par — ${best.event}`);
  } else {
    $("matchBestParStat").hidden = true;
  }
}

function renderHighlights() {
  const recent = countingRounds.slice(-3).map(r => r.value).join(" • ");
  const latest = countingRounds[countingRounds.length - 1];
  const cards = [
    {
      kicker: "CURRENT FORM",
      value: `${mean(stats.last5).toFixed(1)} avg`,
      body: `Last five counting rounds: ${stats.last5.join(" • ")}. Most recent three: ${recent}.`,
    },
    {
      kicker: "LATEST ROUND",
      value: `${latest.value}${latest.finish ? ` • ${latest.finish}` : ""}`,
      body: `${latest.event} • ${prettyDate(latest.date)}${latest.notes ? ` • ${latest.notes}` : ""}.`,
    },
    {
      kicker: "CAREER LOW",
      value: String(stats.careerLow),
      body: "66 (+3) at the EBAL Championship, Oct. 19 2026 — Dublin Ranch's par-63 layout, eleven par 3s. Her low on a full-length course is 77, shot three times: Windsor (Nov. 2025), Paradise Valley (Sep. 2026) and the CIF North Coast Section Division 1 Championship at Monarch Bay (Nov. 2026).",
    },
    {
      kicker: "HIGH SCHOOL",
      value: "EBAL All-League ×2",
      body: `EBAL All-League in 2025 and 2026, and through to the CIF North Coast Section Division I Championship in 2025. ${matches.length} nine-hole matches on record averaging ${mean(matches.map(m => m.score)).toFixed(1)}, low ${Math.min(...matches.map(m => m.score))}.`,
    },
    {
      kicker: "SCHOOL HONORS",
      value: "Athlete of the Month",
      body: "Named a Foothill Athletic Booster Athlete of the Month, November 2025 — a school-wide award across fall sports.",
    },
    {
      kicker: "ACADEMICS",
      value: `${config.gpaUnweighted} GPA`,
      body: `SAT ${config.sat}. CIF North Coast Section President's List, 2025–26.`,
    },
    {
      kicker: "TAEKWONDO",
      value: "2nd-degree black belt",
      body: "In progress with Kukkiwon certification. First degree earned September 2024.",
    },
  ];

  const ps = config.priorityStatus;
  if (ps && ps.level) {
    cards.unshift({
      kicker: "U.S. KIDS GOLF PRIORITY STATUS",
      value: `Level ${ps.level}`,
      body: `${ps.division}, valid ${ps.valid}.`,
    });
  }

  if (config.tourFinishes && config.tourFinishes.length) {
    const f = config.tourFinishes;
    const divisions = [...new Set(f.map(x => x.division))];
    cards.splice(1, 0, {
      kicker: "SEASON TOUR FINISHES",
      value: f.map(x => x.finish).join(" & "),
      body: f.map(x => `${x.finish} on the ${x.tour}, ${x.season}`).join(". ") +
        (divisions.length === 1 ? `. Both in ${divisions[0]}.` : "."),
    });
  }

  if (config.showJgsRankNumber && config.jgsRankNumber) {
    cards.push({
      kicker: "JUNIOR GOLF SCOREBOARD",
      value: `Rank ${config.jgsRankNumber}`,
      body: "See the linked JGS profile for the current ranking.",
    });
  }

  $("highlightGrid").innerHTML = cards.map(card => `
    <article class="highlight-card">
      <span class="highlight-kicker">${esc(card.kicker)}</span>
      <strong>${esc(card.value)}</strong>
      <p>${esc(card.body)}</p>
    </article>`).join("");
}

function renderVideos() {
  const section = $("videos");
  const navLink = document.querySelector('[data-nav="videos"]');
  if (!config.videos.length) {
    section.hidden = true;
    if (navLink) navLink.remove();
    return;
  }
  section.hidden = false;
  $("videoGrid").innerHTML = config.videos.map(video => `
    <a class="video-card" href="${esc(video.url)}" target="_blank" rel="noopener">
      <span aria-hidden="true">▶</span>
      <h3>${esc(video.title)}</h3>
      <p>${esc(video.note || "Watch ↗")}</p>
    </a>`).join("");
}

function renderContact() {
  const section = $("contact");
  const navLink = document.querySelector('[data-nav="contact"]');
  if (!config.recruitingEmail) {
    section.hidden = true;
    if (navLink) navLink.remove();
    return;
  }
  section.hidden = false;
  /* config.emailOwner appends a sentence about who reads the inbox. Leave it
     empty and only the first sentence prints. */
  setText("contactCopy",
    `Email is the fastest way to reach Neha and her family.${config.emailOwner ? ` Messages go to a ${config.emailOwner}.` : ""}`);
  $("contactActions").innerHTML =
    `<a class="button primary" href="mailto:${esc(config.recruitingEmail)}">${esc(config.recruitingEmail)}</a>` +
    (config.resumeUrl ? `<a class="button secondary" href="${esc(config.resumeUrl)}" target="_blank" rel="noopener">Golf resume (PDF)</a>` : "");
  setText("contactCompliance",
    "College coaches at any level are welcome to get in touch.");
}

function ordinal(n) {
  const s = ["th", "st", "nd", "rd"], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function rankTrend(path) {
  /* Compares against the oldest history point inside 35 days. Returns null
     when there is nothing to compare against, so a fresh install prints no
     arrow rather than a misleading zero. History points carry flat keys. */
  const h = Array.isArray(rankings.history) ? rankings.history : [];
  if (h.length < 2) return null;
  const cutoff = Date.now() - 35 * 864e5;
  const older = h.filter(p => Date.parse(p.date) >= cutoff)[0] || h[0];
  const [group, key] = path.split(".");
  const was = older && older[path];
  const now = rankings[group] && rankings[group][key];
  if (typeof was !== "number" || typeof now !== "number") return null;
  const delta = now - was;
  return Math.abs(delta) < 0.005 ? null : delta;
}

function renderRankings() {
  const section = $("rankings");
  if (!section) return;
  const j = rankings.jgs || {};
  const t = rankings.tugr || {};
  const g = rankings.jgh || {};
  if (!config.showRankings || !rankings.updated ||
      (!Object.keys(j).length && !Object.keys(t).length && !Object.keys(g).length)) {
    section.hidden = true;
    return;
  }

  /* Lower is better for every figure here, so a negative delta is progress. */
  const since = path => {
    const d = rankTrend(path);
    if (d == null) return "";
    return d < 0 ? ` Down ${Math.abs(d).toFixed(2)} in the last month.`
                 : ` Up ${d.toFixed(2)} in the last month.`;
  };

  const cards = [];
  if (typeof j.scoring_diff === "number") {
    cards.push({
      kicker: "JGS SCORING DIFFERENTIAL",
      value: j.scoring_diff.toFixed(2),
      body: "Her counting rounds measured against course rating, so a hard course counts for more. Lower is better." + since("jgs.scoring_diff"),
    });
  }
  if (typeof j.gross_scoring_average === "number") {
    cards.push({
      kicker: "GROSS SCORING AVERAGE",
      value: j.gross_scoring_average.toFixed(1),
      body: (typeof j.events === "number" ? `Across ${j.events} ranked events on Junior Golf Scoreboard.` : "Junior Golf Scoreboard.") + since("jgs.gross_scoring_average"),
    });
  }
  if (typeof t.relative_strokes === "number") {
    cards.push({
      kicker: "TUGR RELATIVE STROKES",
      value: t.relative_strokes.toFixed(2),
      body: (typeof t.rounds === "number" ? `${t.rounds} tournament rounds in the ranking.` : "The Ultimate Golf Ranking.") + since("tugr.relative_strokes"),
    });
  }
  if (typeof t.competitors_beaten === "number" && typeof t.competitors_played === "number") {
    cards.push({
      kicker: "HEAD TO HEAD",
      value: `${t.competitors_beaten} of ${t.competitors_played}`,
      body: "Ranked opponents beaten across every event on record.",
    });
  }
  if (typeof t.county === "number" || typeof t.hometown === "number") {
    const where = [];
    if (typeof t.county === "number") where.push(`${ordinal(t.county)} in Alameda County`);
    if (typeof t.hometown === "number") where.push(`${ordinal(t.hometown)} in Pleasanton`);
    cards.push({
      kicker: "REGIONAL STANDING",
      value: where[0].split(" in ")[0],
      body: where.join(", ") + ", on The Ultimate Golf Ranking.",
    });
  }
  if (config.showJgsRankNumber) {
    if (typeof j.rank_overall === "number") {
      cards.push({
        kicker: "JGS RANK",
        value: j.rank_overall.toLocaleString(),
        body: typeof j.class_rank === "number" ? `${j.class_rank.toLocaleString()} in the class of 2028.` : "Junior Golf Scoreboard, overall.",
      });
    }
    if (typeof t.global === "number") {
      cards.push({
        kicker: "TUGR RANK",
        value: t.global.toLocaleString(),
        body: typeof t.state === "number" ? `${t.state.toLocaleString()} in California.` : "The Ultimate Golf Ranking, global.",
      });
    }
  }
  if (config.showJghRankNumber && typeof g.rank_overall === "number") {
    const where = [];
    if (typeof g.class_rank === "number") where.push(`${g.class_rank.toLocaleString()} in the class of 2028`);
    if (typeof g.state_rank === "number") where.push(`${g.state_rank.toLocaleString()} in California`);
    cards.push({
      kicker: "JUNIOR GOLF HUB RANK",
      value: g.rank_overall.toLocaleString(),
      body: where.length ? where.join(", ") + "." : "Junior Golf Hub, overall.",
    });
  }

  if (!cards.length) { section.hidden = true; return; }
  section.hidden = false;
  $("rankingGrid").innerHTML = cards.map(card => `
    <article class="highlight-card">
      <span class="highlight-kicker">${esc(card.kicker)}</span>
      <strong>${esc(card.value)}</strong>
      <p>${esc(card.body)}</p>
    </article>`).join("");
  /* TUGR has a public API and is fetched daily. The Junior Golf Scoreboard
     dashboard is behind a paid subscription, so those figures are typed in —
     the wording must not imply otherwise. */
  const hasT = Object.keys(t).length;
  const typed = [
    Object.keys(j).length && "Junior Golf Scoreboard",
    Object.keys(g).length && "Junior Golf Hub",
  ].filter(Boolean);
  setText("rankingsIntro", [
    hasT && "TUGR figures refresh automatically each morning.",
    typed.length && `${typed.join(" and ")} figures are entered by hand from ${typed.length > 1 ? "their profiles" : "its profile"}.`,
  ].filter(Boolean).join(" "));
  setText("rankingUpdated",
    `Checked ${prettyDate(rankings.updated)}. The linked profiles are authoritative.`);
}

/* ==========================================================================
   Charts
   ========================================================================== */

function movingAverage(values, windowSize = 5) {
  return values.map((_, i) => {
    if (i < windowSize - 1) return null;
    return mean(values.slice(i - windowSize + 1, i + 1));
  });
}

function drawScoreChart(containerId, rounds, options = {}) {
  const container = $(containerId);
  if (!container || !rounds.length) return;

  // On a phone the SVG is scaled down to fit, so a wide viewBox would render
  // 12px labels at ~4px. A narrower box means less downscaling.
  const narrow = typeof window !== "undefined" && window.innerWidth < 700;
  const width = narrow ? 620 : 1040;
  const height = options.height || (narrow ? 440 : 390);
  const pad = { top: 28, right: 28, bottom: 76, left: 58 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const values = rounds.map(r => r.value);
  const avg = movingAverage(values, options.windowSize || 5);
  const minScore = options.minScore ?? Math.max(70, Math.floor((Math.min(...values) - 3) / 5) * 5);
  const maxScore = options.maxScore ?? Math.min(120, Math.ceil((Math.max(...values) + 3) / 5) * 5);

  const x = i => pad.left + (rounds.length === 1 ? plotW / 2 : (i * plotW) / (rounds.length - 1));
  const y = value => pad.top + ((maxScore - value) / (maxScore - minScore)) * plotH;

  const label = options.showYears
    ? `Career scoring chart: ${rounds.length} tournament rounds from ${rounds[0].date.slice(0, 4)} to ${rounds[rounds.length - 1].date.slice(0, 4)}, scoring average falling from ${stats.firstSeasonAvg.toFixed(1)} to ${stats.currentSeasonAvg.toFixed(1)}.`
    : `Recent form: last ${rounds.length} rounds, averaging ${mean(values).toFixed(1)}, low ${Math.min(...values)}.`;

  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)}">`;

  for (let tick = minScore; tick <= maxScore; tick += 5) {
    const yy = y(tick);
    svg += `<line x1="${pad.left}" x2="${width - pad.right}" y1="${yy}" y2="${yy}" stroke="#dfe4df" stroke-width="1"/>`;
    svg += `<text x="${pad.left - 12}" y="${yy + 4}" text-anchor="end" font-size="12" fill="#66706a">${tick}</text>`;
  }

  [80, 85, 90].forEach(benchmark => {
    if (benchmark < minScore || benchmark > maxScore) return;
    const yy = y(benchmark);
    const isPrimary = benchmark === 80;
    svg += `<line x1="${pad.left}" x2="${width - pad.right}" y1="${yy}" y2="${yy}" stroke="#1f6a43" stroke-width="1.3" stroke-dasharray="${isPrimary ? "6 6" : "3 6"}" opacity="${isPrimary ? ".55" : ".22"}"/>`;
    // No inline label: at some data shapes it lands on top of the points.
    // The dashed line is identified in the chart legend instead.
  });

  if (options.showYears) {
    let previousYear = null;
    rounds.forEach((r, i) => {
      const year = r.date.slice(0, 4);
      if (year !== previousYear) {
        if (i > 0) {
          const xx = (x(i - 1) + x(i)) / 2;
          svg += `<line x1="${xx}" x2="${xx}" y1="${pad.top}" y2="${height - pad.bottom + 14}" stroke="#b9c2bc" stroke-width="1" stroke-dasharray="4 5"/>`;
        }
        previousYear = year;
      }
    });
  }

  svg += `<polyline points="${rounds.map((r, i) => `${x(i)},${y(r.value)}`).join(" ")}" fill="none" stroke="#1f6a43" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" opacity=".38"/>`;

  let segment = [];
  const flush = () => {
    if (segment.length) {
      svg += `<polyline points="${segment.join(" ")}" fill="none" stroke="#15231b" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    }
    segment = [];
  };
  avg.forEach((v, i) => (v == null ? flush() : segment.push(`${x(i)},${y(v)}`)));
  flush();

  rounds.forEach((r, i) => {
    const xx = x(i);
    const yy = y(r.value);
    const tip = `${r.value} at ${r.event}, ${prettyDate(r.date)}, ${r.tour}`;
    svg += `<circle class="score-point" data-index="${i}" cx="${xx}" cy="${yy}" r="${narrow ? 7 : 5.5}" fill="#1f6a43" stroke="#ffffff" stroke-width="2.5" tabindex="0" role="img" aria-label="${esc(tip)}"><title>${esc(tip)}</title></circle>`;

    if (!options.showYears && (i === 0 || i === rounds.length - 1)) {
      svg += `<text x="${xx}" y="${height - 30}" text-anchor="middle" font-size="12" font-weight="700" fill="#66706a">${i === 0 ? "Earlier" : "Latest"}</text>`;
    }
  });

  if (options.showYears) {
    const groups = {};
    rounds.forEach((r, i) => ((groups[r.date.slice(0, 4)] ||= []).push(i)));
    Object.entries(groups).forEach(([year, idxs]) => {
      const center = (x(idxs[0]) + x(idxs[idxs.length - 1])) / 2;
      svg += `<text x="${center}" y="${height - 30}" text-anchor="middle" font-size="15" font-weight="850" fill="#15231b">${year}</text>`;
    });
  }

  svg += `<text x="17" y="${pad.top + plotH / 2}" transform="rotate(-90 17 ${pad.top + plotH / 2})" text-anchor="middle" font-size="12" fill="#66706a">18-hole score • lower is better</text>`;
  svg += `</svg>`;
  container.innerHTML = svg;

  attachTooltips(container, rounds);
}

function attachTooltips(container, rounds) {
  let tooltip = document.querySelector(".chart-tooltip");
  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.className = "chart-tooltip";
    tooltip.setAttribute("aria-hidden", "true");
    document.body.appendChild(tooltip);
  }

  const show = (el, evt) => {
    const r = rounds[Number(el.dataset.index)];
    tooltip.innerHTML = `<strong>${esc(r.value)}</strong> · ${esc(r.event)}<br>${esc(prettyDate(r.date))} · ${esc(r.tour)}`;
    const box = el.getBoundingClientRect();
    tooltip.style.left = `${evt?.clientX ?? box.left + box.width / 2}px`;
    tooltip.style.top = `${evt?.clientY ?? box.top}px`;
    tooltip.style.opacity = "1";
  };
  const hide = () => { tooltip.style.opacity = "0"; };

  container.querySelectorAll(".score-point").forEach(el => {
    el.addEventListener("mouseenter", e => show(el, e));
    el.addEventListener("mousemove", e => show(el, e));
    el.addEventListener("mouseleave", hide);
    el.addEventListener("focus", () => show(el));
    el.addEventListener("blur", hide);
  });
}

function renderCharts() {
  drawScoreChart("scoreChart", countingRounds, { showYears: true, minScore: 75, maxScore: 115 });

  const recent = countingRounds.slice(-15);
  const recentValues = recent.map(r => r.value);
  drawScoreChart("recentScoreChart", recent, {
    height: 330,
    minScore: Math.max(70, Math.floor((Math.min(...recentValues) - 2) / 5) * 5),
    maxScore: Math.min(110, Math.ceil((Math.max(...recentValues) + 2) / 5) * 5),
  });

  setText("recentAvg", mean(stats.last5).toFixed(1));
  setText("recentLow", Math.min(...stats.last5));
  setText("sub80Count", stats.sub80);
  setText("sub86Count", stats.sub86);

  $("yearSummary").innerHTML = stats.seasons.map(year => {
    const vals = stats.bySeason[year];
    return `<article class="year-card">
      <div class="year">${esc(year)} SEASON</div>
      <div class="year-main"><span class="year-avg">${mean(vals).toFixed(1)}</span><span class="year-label">scoring avg</span></div>
      <div class="year-meta">${vals.length} rounds • low ${Math.min(...vals)}</div>
    </article>`;
  }).join("");
}

/* ==========================================================================
   Round shape — local preview only, never renders on the live domain

   A score says what happened. It does not say why. Two rounds of 84 can be
   fourteen pars and four blow-ups, or eighteen bogeys — completely different
   problems with completely different fixes.

   `holePars` and `holes` are optional 18-element arrays on a round. When both
   are present the round's shape is computed: birdies, pars, bogeys, and holes
   of double bogey or worse. The number to watch is doubles-or-worse per round.
   It moves before the scoring average does.
   ========================================================================== */

function roundShape(r) {
  if (!Array.isArray(r.holes) || !Array.isArray(r.holePars)) return null;
  if (r.holes.length !== 18 || r.holePars.length !== 18) return null;

  const shape = {
    birdies: 0, pars: 0, bogeys: 0, doubles: 0, lostAboveBogey: 0,
    triplePlus: 0,          // doubles that were worse than a double
    front: 0, back: 0,      // which nine the doubles landed on
    backToBack: 0,          // doubles immediately following another double
    byPar: { 3: { played: 0, doubles: 0 }, 4: { played: 0, doubles: 0 }, 5: { played: 0, doubles: 0 } },
    holes: [],              // 1-indexed hole numbers that went double or worse
  };

  let previousWasDouble = false;
  r.holes.forEach((strokes, i) => {
    const par = r.holePars[i];
    const diff = strokes - par;
    if (shape.byPar[par]) shape.byPar[par].played++;

    if (diff <= -1) shape.birdies++;
    else if (diff === 0) shape.pars++;
    else if (diff === 1) shape.bogeys++;
    else {
      shape.doubles++;
      shape.lostAboveBogey += diff - 1;   // strokes beyond a bogey on that hole
      if (diff >= 3) shape.triplePlus++;
      if (i < 9) shape.front++; else shape.back++;
      if (previousWasDouble) shape.backToBack++;
      if (shape.byPar[par]) shape.byPar[par].doubles++;
      shape.holes.push(i + 1);
    }
    previousWasDouble = diff >= 2;
  });

  const total = r.holes.reduce((a, b) => a + b, 0);
  shape.total = total;
  shape.par = r.holePars.reduce((a, b) => a + b, 0);
  shape.toPar = total - shape.par;
  shape.ifNoDoubles = total - shape.lostAboveBogey;  // every double capped at bogey

  /* Optional putt data splits the round into approach and putting.

     A hole's score decomposes exactly, with no fudge factor:

       strokesToGreen = strokes - putts
       approachDelta  = strokesToGreen - regulation   (reg: 1 on a par 3, 2 on a 4, 3 on a 5)
       puttDelta      = putts - 2
       approachDelta + puttDelta === strokes - par

     So every stroke over par is attributable to one side or the other. A round
     can be +14 with the approach play level and the putter costing all of it,
     and the raw score cannot tell those apart. This can.

     Entries may be null for holes where the putt count isn't known — a card
     reconstructed from memory usually is partial. Everything below is then
     computed over the covered holes only, and `puttsCovered` says how many,
     so a partial round is never presented as a full one. */
  if (Array.isArray(r.holePutts) && r.holePutts.length === 18) {
    const regulation = par => (par === 3 ? 1 : par === 4 ? 2 : 3);
    shape.putts = 0;
    shape.threePutts = 0;
    shape.gir = 0;
    shape.approachDelta = 0;
    shape.puttDelta = 0;
    shape.puttsCovered = 0;

    r.holePutts.forEach((putts, i) => {
      if (putts == null || !Number.isFinite(putts)) return;
      const par = r.holePars[i];
      const strokesToGreen = r.holes[i] - putts;
      shape.puttsCovered++;
      shape.putts += putts;
      if (putts >= 3) shape.threePutts++;
      if (strokesToGreen <= regulation(par)) shape.gir++;
      shape.approachDelta += strokesToGreen - regulation(par);
      shape.puttDelta += putts - 2;
    });

    if (!shape.puttsCovered) {          // array present but entirely empty
      ["putts", "threePutts", "gir", "approachDelta", "puttDelta", "puttsCovered"]
        .forEach(k => delete shape[k]);
    }
  }
  return shape;
}

/* Approach vs putting. Only rendered for rounds that carry `holePutts`.

   This is the section that answers "was that a ball-striking round or a
   putting round", which a stroke count alone cannot. */
function puttingSplit(rounds) {
  const withPutts = rounds.filter(r => {
    const s = roundShape(r);
    return s && s.putts != null;
  });

  if (!withPutts.length) {
    return `
      <h3 class="shape-sub">Approach vs putting</h3>
      <p class="footnote">
        No rounds carry putt data yet. Add a third 18-element array,
        <code>holePutts</code>, to a round and this splits every stroke over par
        into approach and putting — the two get confused constantly, and they are
        completely different problems.
      </p>`;
  }

  const rows = withPutts.map(r => {
    const s = roundShape(r);
    const sign = n => (n >= 0 ? "+" : "") + n;
    const partial = s.puttsCovered < 18;
    return `<tr>
      <td>${esc(prettyDate(r.date))}${partial ? ` <span class="muted">(${s.puttsCovered} of 18 holes)</span>` : ""}</td>
      <td class="num"><strong>${s.total}</strong> <span class="muted">${sign(s.toPar)}</span></td>
      <td class="num">${s.gir}/${s.puttsCovered}</td>
      <td class="num">${s.putts}</td>
      <td class="num">${s.threePutts}</td>
      <td class="num ${s.approachDelta > s.puttDelta ? "flag" : ""}">${sign(s.approachDelta)}</td>
      <td class="num ${s.puttDelta > s.approachDelta ? "flag" : ""}">${sign(s.puttDelta)}</td>
    </tr>`;
  }).join("");

  const shapes = withPutts.map(roundShape);
  const appr = shapes.reduce((a, s) => a + s.approachDelta, 0);
  const putt = shapes.reduce((a, s) => a + s.puttDelta, 0);
  const covered = shapes.reduce((a, s) => a + s.puttsCovered, 0);
  const verdict = appr === putt
    ? "Approach and putting are costing the same."
    : appr > putt
      ? "<strong>Approach play is the larger cost.</strong>"
      : "<strong>Putting is the larger cost.</strong>";

  return `
    <h3 class="shape-sub">Approach vs putting</h3>

    <div class="progress-stats">
      <div class="progress-stat"><span class="progress-value">${appr >= 0 ? "+" : ""}${appr}</span><span class="progress-label">Strokes lost to approach</span></div>
      <div class="progress-stat"><span class="progress-value">${putt >= 0 ? "+" : ""}${putt}</span><span class="progress-label">Strokes lost to putting</span></div>
      <div class="progress-stat"><span class="progress-value">${(shapes.reduce((a, s) => a + s.putts, 0) / covered).toFixed(2)}</span><span class="progress-label">Putts per hole</span></div>
      <div class="progress-stat"><span class="progress-value">${Math.round((shapes.reduce((a, s) => a + s.gir, 0) / covered) * 100)}%</span><span class="progress-label">Greens in regulation</span></div>
    </div>

    <div class="table-wrap">
      <table class="results-table">
        <thead><tr>
          <th>Date</th><th class="num">Score</th><th class="num">GIR</th>
          <th class="num">Putts</th><th class="num">3-putts</th>
          <th class="num">Approach</th><th class="num">Putting</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>

    <p class="footnote">
      ${verdict}
      Every stroke over par belongs to exactly one side: <strong>approach</strong> is
      strokes taken to reach the green beyond regulation, <strong>putting</strong> is
      putts beyond two. The two columns always sum to the round's score to par, so
      nothing is double-counted or lost.
      ${shapes.some(s => s.puttsCovered < 18)
        ? " Rows marked with a hole count are partial — those figures cover only the holes with putt data, so they are not comparable to a full round."
        : ""}
      ${withPutts.length < 3 ? ` Only ${withPutts.length} round${withPutts.length === 1 ? "" : "s"} with putt data so far.` : ""}
    </p>`;
}

/* Where the doubles come from. A count says how many; this says which holes
   are generating them, which is the part that can actually be practised. */
function doublesBreakdown(shapes, rounds) {
  const totalDoubles = shapes.reduce((a, s) => a + s.doubles, 0);
  if (!totalDoubles) return "";

  const sum = key => shapes.reduce((a, s) => a + s[key], 0);
  const byPar = { 3: { played: 0, doubles: 0 }, 4: { played: 0, doubles: 0 }, 5: { played: 0, doubles: 0 } };
  shapes.forEach(s => [3, 4, 5].forEach(p => {
    byPar[p].played += s.byPar[p].played;
    byPar[p].doubles += s.byPar[p].doubles;
  }));

  const parRows = [3, 4, 5].map(p => {
    const { played, doubles } = byPar[p];
    if (!played) return "";
    const rate = (doubles / played) * 100;
    return `<tr>
      <td>Par ${p}s</td>
      <td class="num">${played}</td>
      <td class="num">${doubles}</td>
      <td class="num ${rate >= 20 ? "flag" : ""}">${rate.toFixed(0)}%</td>
      <td class="num">${((doubles / totalDoubles) * 100).toFixed(0)}%</td>
    </tr>`;
  }).join("");

  const front = sum("front"), back = sum("back");
  const b2b = sum("backToBack"), triples = sum("triplePlus");

  const perRoundHoles = rounds.map(r => {
    const s = roundShape(r);
    return `<li><strong>${esc(prettyDate(r.date))}</strong> — holes ${s.holes.join(", ")}</li>`;
  }).join("");

  return `
    <h3 class="shape-sub">Where the doubles come from</h3>

    <div class="table-wrap">
      <table class="results-table">
        <thead><tr>
          <th>Hole type</th><th class="num">Played</th><th class="num">Doubles</th>
          <th class="num">Rate</th><th class="num">Share of all</th>
        </tr></thead>
        <tbody>${parRows}</tbody>
      </table>
    </div>

    <div class="progress-stats">
      <div class="progress-stat"><span class="progress-value">${front} / ${back}</span><span class="progress-label">Front nine / back nine</span></div>
      <div class="progress-stat"><span class="progress-value">${b2b}</span><span class="progress-label">Immediately after another double</span></div>
      <div class="progress-stat"><span class="progress-value">${triples}</span><span class="progress-label">Worse than a double</span></div>
      <div class="progress-stat"><span class="progress-value">${totalDoubles}</span><span class="progress-label">Total, all rounds on file</span></div>
    </div>

    <p class="footnote">
      <strong>Rate</strong> is doubles as a share of that hole type played, which is the
      comparable number — there are simply more par 4s in a round.
      <strong>Immediately after another double</strong> counts compounding: one bad hole
      becoming two. <strong>Worse than a double</strong> separates a bad hole from a lost one.
    </p>

    <p class="footnote"><strong>Hole numbers:</strong></p>
    <ul class="shape-holes">${perRoundHoles}</ul>`;
}

function renderRoundShape() {
  const section = $("roundShape");
  if (!section) return;
  if (!isPreviewHost()) return;

  const withCards = allRounds
    .filter(r => roundShape(r))
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));

  if (!withCards.length) return;
  section.hidden = false;

  const rows = withCards.map(r => {
    const s = roundShape(r);
    return `<tr>
      <td>${esc(prettyDate(r.date))}</td>
      <td>${esc(r.event)}</td>
      <td class="num"><strong>${s.total}</strong> <span class="muted">${s.toPar >= 0 ? "+" : ""}${s.toPar}</span></td>
      <td class="num">${s.birdies || "—"}</td>
      <td class="num">${s.pars}</td>
      <td class="num">${s.bogeys}</td>
      <td class="num ${s.doubles >= 3 ? "flag" : ""}">${s.doubles}</td>
      <td class="num">${s.lostAboveBogey}</td>
      <td class="num"><strong>${s.ifNoDoubles}</strong></td>
    </tr>`;
  }).join("");

  const shapes = withCards.map(roundShape);
  const avgDoubles = mean(shapes.map(s => s.doubles));
  const avgLost = mean(shapes.map(s => s.lostAboveBogey));
  const avgActual = mean(shapes.map(s => s.total));
  const avgCapped = mean(shapes.map(s => s.ifNoDoubles));

  section.innerHTML = `
    <div class="section-heading">
      <h2>Round shape</h2>
      <p class="section-note">Local preview only — this section is not published.</p>
    </div>

    <div class="progress-stats">
      <div class="progress-stat"><span class="progress-value">${avgDoubles.toFixed(1)}</span><span class="progress-label">Doubles or worse, per round</span></div>
      <div class="progress-stat"><span class="progress-value">${avgLost.toFixed(1)}</span><span class="progress-label">Strokes lost above bogey</span></div>
      <div class="progress-stat"><span class="progress-value">${avgActual.toFixed(1)}</span><span class="progress-label">Actual average</span></div>
      <div class="progress-stat"><span class="progress-value">${avgCapped.toFixed(1)}</span><span class="progress-label">Average with every double capped at bogey</span></div>
    </div>

    <div class="table-wrap">
      <table class="results-table">
        <thead><tr>
          <th>Date</th><th>Event</th><th class="num">Score</th>
          <th class="num">Birdies</th><th class="num">Pars</th><th class="num">Bogeys</th>
          <th class="num">Dbl+</th><th class="num">Lost</th><th class="num">Capped</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>

    <p class="footnote">
      <strong>Capped</strong> is what the round would have been with every double bogey or worse
      played as a bogey — no extra good shots, just no compounding. The gap between
      <strong>Actual</strong> and <strong>Capped</strong> is the entire opportunity.
    </p>

    ${puttingSplit(withCards)}

    ${doublesBreakdown(shapes, withCards)}

    <p class="footnote">
      ${withCards.length < 4
        ? `<strong>${withCards.length} round${withCards.length === 1 ? "" : "s"} with card data — too few to call any of this a trend.</strong>
           Add <code>holePars</code> and <code>holes</code> to a round in <code>script.js</code> to include it here.`
        : `${withCards.length} rounds with card data.`}
    </p>`;
}

/* ==========================================================================
   Local setup checklist — never renders on the live domain
   ========================================================================== */

function isPreviewHost() {
  return ["localhost", "127.0.0.1", ""].includes(location.hostname) || location.protocol === "file:";
}

function loadAnalytics() {
  if (!config.goatCounterUrl) return;
  const el = document.createElement("script");
  el.async = true;
  el.dataset.goatcounter = config.goatCounterUrl;
  el.src = "//gc.zgo.at/count.js";
  document.body.appendChild(el);
}

function renderSetupBanner() {
  if (!isPreviewHost()) return;

  const todo = [
    [!config.recruitingEmail, "Add config.recruitingEmail — the contact section is hidden without it"],
    [!config.swingVideoUrl && !config.videos.length, "Add at least one swing video to config.videos"],
    [!config.resumeUrl, "Add a one-page PDF golf resume and set config.resumeUrl"],
    [config.jgsProfileUrl === "https://www.juniorgolfscoreboard.com/", "Point config.jgsProfileUrl at Neha's JGS profile, not the JGS homepage"],
    [config.tugrProfileUrl === "https://www.tugr.org/", "Point config.tugrProfileUrl at Neha's TUGR profile, not the TUGR homepage"],
    [!config.heightFtIn, "Add config.heightFtIn — coaches ask for it"],
    [!config.driverCarryYds, "Add config.driverCarryYds — coaches ask for it"],
    [!allRounds.some(r => r.tees), "Add tees and yardage to recent rounds so scores can be read in context"],
  ].filter(([show]) => show).map(([, text]) => text);

  const banner = $("setupBanner");
  if (!todo.length) {
    banner.hidden = true;
    return;
  }
  banner.hidden = false;
  banner.innerHTML =
    `<strong>Local preview only — ${todo.length} item${todo.length === 1 ? "" : "s"} to finish before sharing this URL</strong>
     <ul>${todo.map(item => `<li>${esc(item)}</li>`).join("")}</ul>`;
}

/* ==========================================================================
   Boot
   ========================================================================== */

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    renderResults(btn.dataset.filter);
  });
});

$("downloadCsv").addEventListener("click", downloadCsv);

/* Each section renders independently so one bad row cannot blank the rest. */
[
  ["hero", renderHero],
  ["quick links", renderQuickLinks],
  ["results", renderResults],
  ["schedule", renderSchedule],
  ["matches", renderMatches],
  ["profile", renderProfile],
  ["highlights", renderHighlights],
  ["rankings", renderRankings],
  ["videos", renderVideos],
  ["contact", renderContact],
  ["charts", renderCharts],
  ["timeline note", renderTimelineNote],
  ["development focus", renderDevelopmentFocus],
  ["round shape", renderRoundShape],
  ["analytics", loadAnalytics],
  ["setup banner", renderSetupBanner],
].forEach(([name, fn]) => {
  try {
    fn();
  } catch (err) {
    console.error(`Failed to render ${name}:`, err);
  }
});

let resizeTimer;
let lastNarrow = window.innerWidth < 700;
window.addEventListener("resize", () => {
  const nowNarrow = window.innerWidth < 700;
  if (nowNarrow === lastNarrow) return;
  lastNarrow = nowNarrow;
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(renderCharts, 150);
});
