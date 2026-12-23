// ============================================================
//  PART 1: SETTINGS - change these once, before you publish.
//  Edit only the text between the "quotes".
// ============================================================
const SETTINGS = {
  sampleData: true,            // change to false when your real scores are in

  region: "Asia",
  title: "Partner League",
  subtitle: "A competition for introducing brokers. Grow your network, climb the table, win cash prizes.",
  startDate: "Start date",
  endDate: "End date",
  lastUpdated: "22 Dec 2026, 12:00",
  updateNote: "Updated every day. Standings are provisional until results are validated.",

  currency: "$",
  prizes: [800, 500, 400],     // 1st, 2nd, 3rd place
  minimum: "At least 3 qualified FTDs and $250 net deposits",

  // The four scores and the maximum points for each
  kpis: [
    { name: "Net deposits",   max: 45 },
    { name: "FTDs",           max: 25 },
    { name: "Active clients", max: 15 },
    { name: "Spreadpay",      max: 15 }
  ],

  // Sections that open when tapped. Each line in "quotes" is one paragraph.
  sections: [
    { title: "About the competition", text: [
      "Write here what the competition is and who can take part."
    ]},
    { title: "How your score is calculated", text: [
      "Your total is the sum of four scores: net deposits (up to 45 points), FTDs (up to 25), active clients (up to 15) and Spreadpay (up to 15). The maximum is 100.",
      "Write here how points are given for each one."
    ]},
    { title: "Competition rules", text: [
      "Prizes go, in ranking order, to the highest-ranked IBs who meet the minimum. If nobody qualifies for a prize, it is not paid.",
      "Write the rest of your rules here."
    ]},
    { title: "Key dates", text: [
      "Launch: add date",
      "Last day: add date",
      "Winners announced: add date",
      "Prizes paid: add date"
    ]}
  ]
};

// ============================================================
//  PART 2: SCORES - replace these rows every time you update.
//  You can copy the rows straight from Google Sheets or Excel.
//  Column order:
//  Affiliate ID, Net deposits, FTDs, Active clients, Spreadpay, Minimum met (yes/no)
//  The page adds up the total and sorts the ranking for you.
//  Never put names, emails or money amounts here: it is public.
// ============================================================
const SCORES = `
100001, 38.2, 25.0, 9.0, 11.4, yes
100002, 45.0, 12.5, 6.0, 8.1, no
100003, 27.6, 25.0, 11.0, 5.2, yes
100004, 21.9, 25.0, 4.0, 6.7, yes
100005, 30.4, 12.5, 3.0, 9.8, no
100006, 18.3, 25.0, 5.0, 2.6, yes
100007, 24.7, 12.5, 7.0, 4.4, no
100008, 12.1, 12.5, 15.0, 7.3, no
100009, 19.8, 12.5, 2.0, 10.6, no
100010, 8.4, 25.0, 6.0, 1.9, yes
100011, 16.6, 12.5, 4.0, 3.7, no
100012, 22.0, 0.0, 3.0, 8.8, no
100013, 5.3, 12.5, 8.0, 6.1, no
100014, 14.9, 12.5, 1.0, 2.2, no
100015, 0.0, 0.0, 12.0, 15.0, no
100016, 9.7, 12.5, 2.0, 1.5, no
100017, 17.2, 0.0, 4.0, 3.3, no
100018, 3.8, 12.5, 3.0, 2.9, no
100019, 11.5, 0.0, 5.0, 4.0, no
100020, 2.4, 12.5, 2.0, 0.6, no
100021, 1.1, 12.5, 1.0, 0.8, no
100022, 7.9, 0.0, 2.0, 3.5, no
100023, 0.5, 12.5, 0.0, 0.0, no
100024, 4.2, 0.0, 1.0, 1.7, no
`;
