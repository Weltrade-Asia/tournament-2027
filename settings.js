// ============================================================
//  DOUBLE WIN CHALLENGE - TEXTS AND SETTINGS
//  Change only the words between the "quotes".
//  Do not delete quotes, commas or brackets.
//  The daily scores are NOT here. They are in ranking.csv.
// ============================================================
const SETTINGS = {
  defaultLanguage: "th",          // "th" or "en"

  signUpUrl: "https://secure.weltrade.com/login/registration",
  openProUrl: "https://secure.weltrade.com/open-account/pro",

  // The two account buttons switch on by themselves at this moment (Thailand time)
  buttonsOpen: "2027-01-01T00:00:00+07:00",

  start: "2027-01-04T00:00:00+07:00",   // Monday of week 1, Thailand time
  end:   "2027-03-27T00:00:00+07:00",   // the moment after the last day

  prizes: ["$1,000", "$500", "$250", "$150", "$100"],
  minLots: 5,
  minTrades: 20,

  // ---------- TERMS AND CONDITIONS (terms.html) ----------
  // Leave the lists empty until Legal approves the text.
  // One section = ["Title", "Text"],   Use \n for a new line.
  termsUpdated: "",
  terms: {
    en: [
    ],
    th: [
    ]
  },

  text: {
    // ======================= ENGLISH =======================
    en: {
      navRanking: "Ranking",
      joinNow: "Join now",
      back: "Back to the challenge",
      slogan: ["Win for profit.", "Win for volume."],
      intro: "4 January – 26 March 2027. 10 traders share USD 4,000 in cash. One trader can win in both.",

      profit: "Top profit",
      profitNote: "The highest profit in percent.",
      volume: "Top volume",
      volumeNote: "The most lots traded.",
      places: ["1st place", "2nd", "3rd", "4th", "5th"],

      weeksTitle: "Twelve weeks to compete",
      weeksDates: "Monday, 4 January to Friday, 26 March 2027",
      weeks: [["4 Jan", "Start"], ["11 Jan", ""], ["18 Jan", ""], ["25 Jan", ""], ["1 Feb", ""], ["8 Feb", ""], ["15 Feb", "Halfway"], ["22 Feb", ""], ["1 Mar", ""], ["8 Mar", ""], ["15 Mar", ""], ["22 Mar", "Final week"]],
      thisWeek: "This week",

      howTitle: "How to join",
      howNote: "Open to all clients in Thailand, new and existing.",
      signUp: "I'm new: sign up",
      openPro: "I'm a client: open a Pro account",
      opensNote: "Opens on 1 January 2027",
      steps: [
        ["Open a new MT5 Pro account", "Opened on or after 1 January 2027. No separate registration is needed."],
        ["Deposit at least USD 200", "Make a new deposit to this account."],
        ["Close at least 5 lots in at least 20 trades", "On XAUUSD or FX pairs, during the contest dates."]
      ],

      rankingTitle: "Current ranking",
      fullTitle: "Full ranking",
      updated: "Updated once a day. Shows results up to the end of the previous day.",
      lastUpdate: "Updated once a day. Shows results up to the end of the previous day. Last update: {date}",
      checkLabel: "Check your place",
      checkPlaceholder: "MT5 Pro account number",
      check: "Check",
      seeFull: "See the full ranking",
      place: "Place", account: "Account", trades: "Trades", profitCol: "Profit", lotsCol: "Lots",
      cup: "Prize place",
      empty: "The ranking appears when the first accounts reach 5 lots and 20 trades.",
      loadError: "The ranking could not be loaded. Please try again later.",
      showing: "Showing {n} of {total} ranked accounts",
      showMore: "Show more",
      enterFull: "Please enter your full account number.",
      notFound: "This account is not in the ranking yet. Please check the number. New accounts appear after the next daily update.",
      found: "{account}: place {p} for profit, place {v} for volume.",
      notYet: "{account} is not ranked yet: {lots} of 5 lots, {trades} of 20 trades.",
      several: "More than one account matches the visible digits:",
      rankingNote: "Only closed trades on XAUUSD and FX pairs count. Accounts with at least 5 lots and 20 trades are ranked. Account numbers are partly hidden. The cup marks the five prize places. An account with a loss cannot win a profit prize.",

      rulesTitle: "Main conditions",
      termsLink: "Full terms and conditions",
      rules: [
        "Only new MT5 Pro accounts opened in Thailand on or after 1 January 2027 can take part.",
        "Only closed trades on XAUUSD and FX pairs count. To be ranked, an account needs at least 5 lots and 20 trades.",
        "Prizes are paid in cash to the winners' Safe within 14 days after the contest ends.",
        "All trading strategies are allowed, except those prohibited by the full terms and conditions."
      ],

      termsTitle: "Terms and conditions",
      termsIntro: "Double Win Challenge, 4 January – 26 March 2027.",
      termsUpdatedText: "Last updated: {date}",
      termsSoon: "The full terms and conditions will be published here before 4 January 2027.",

      risk: "Trading involves risk. Not investment advice. Capital at risk."
    },

    // ======================== THAI =========================
    th: {
      navRanking: "อันดับ",
      joinNow: "เข้าร่วมเลย",
      back: "กลับไปหน้าการแข่งขัน",
      slogan: ["ชนะด้วยกำไร", "ชนะด้วยวอลุ่ม"],
      intro: "4 มกราคม – 26 มีนาคม 2027 เทรดเดอร์ 10 คน แบ่งเงินรางวัลรวม USD 4,000 เทรดเดอร์หนึ่งคนชนะได้ทั้งสองประเภท",

      profit: "กำไรสูงสุด",
      profitNote: "กำไรสูงสุดคิดเป็นเปอร์เซ็นต์",
      volume: "วอลุ่มสูงสุด",
      volumeNote: "จำนวนล็อตที่เทรดมากที่สุด",
      places: ["อันดับ 1", "อันดับ 2", "อันดับ 3", "อันดับ 4", "อันดับ 5"],

      weeksTitle: "แข่งขัน 12 สัปดาห์",
      weeksDates: "วันจันทร์ที่ 4 มกราคม ถึงวันศุกร์ที่ 26 มีนาคม 2027",
      weeks: [["4 ม.ค.", "เริ่ม"], ["11 ม.ค.", ""], ["18 ม.ค.", ""], ["25 ม.ค.", ""], ["1 ก.พ.", ""], ["8 ก.พ.", ""], ["15 ก.พ.", "ครึ่งทาง"], ["22 ก.พ.", ""], ["1 มี.ค.", ""], ["8 มี.ค.", ""], ["15 มี.ค.", ""], ["22 มี.ค.", "สุดท้าย"]],
      thisWeek: "สัปดาห์นี้",

      howTitle: "วิธีเข้าร่วม",
      howNote: "สำหรับลูกค้าทุกคนในประเทศไทย ทั้งลูกค้าใหม่และลูกค้าปัจจุบัน",
      signUp: "ลูกค้าใหม่: สมัครเลย",
      openPro: "ลูกค้าปัจจุบัน: เปิดบัญชี Pro",
      opensNote: "เปิดให้สมัครวันที่ 1 มกราคม 2027",
      steps: [
        ["เปิดบัญชี MT5 Pro ใหม่", "เปิดตั้งแต่วันที่ 1 มกราคม 2027 เป็นต้นไป ไม่ต้องลงทะเบียนเพิ่มเติม"],
        ["ฝากเงินขั้นต่ำ USD 200", "ฝากเงินใหม่เข้าบัญชีนี้"],
        ["ปิดออเดอร์อย่างน้อย 5 ล็อต และอย่างน้อย 20 ออเดอร์", "เทรด XAUUSD หรือคู่เงิน FX ในช่วงเวลาการแข่งขัน"]
      ],

      rankingTitle: "อันดับล่าสุด",
      fullTitle: "อันดับทั้งหมด",
      updated: "อัปเดตวันละครั้ง แสดงผลถึงสิ้นวันก่อนหน้า",
      lastUpdate: "อัปเดตวันละครั้ง แสดงผลถึงสิ้นวันก่อนหน้า อัปเดตล่าสุด: {date}",
      checkLabel: "ตรวจสอบอันดับของคุณ",
      checkPlaceholder: "หมายเลขบัญชี MT5 Pro",
      check: "ตรวจสอบ",
      seeFull: "ดูอันดับทั้งหมด",
      place: "อันดับ", account: "บัญชี", trades: "ออเดอร์", profitCol: "กำไร", lotsCol: "ล็อต",
      cup: "อันดับที่ได้รับรางวัล",
      empty: "อันดับจะแสดงเมื่อมีบัญชีแรกที่เทรดครบ 5 ล็อต และ 20 ออเดอร์",
      loadError: "ไม่สามารถโหลดอันดับได้ กรุณาลองใหม่ภายหลัง",
      showing: "แสดง {n} จาก {total} บัญชีที่มีอันดับ",
      showMore: "แสดงเพิ่มเติม",
      enterFull: "กรุณากรอกหมายเลขบัญชีให้ครบ",
      notFound: "บัญชีนี้ยังไม่มีอันดับ กรุณาตรวจสอบหมายเลข บัญชีใหม่จะแสดงหลังการอัปเดตประจำวันครั้งถัดไป",
      found: "{account}: อันดับ {p} ด้านกำไร, อันดับ {v} ด้านวอลุ่ม",
      notYet: "{account} ยังไม่ได้รับการจัดอันดับ: {lots} จาก 5 ล็อต, {trades} จาก 20 ออเดอร์",
      several: "มีมากกว่าหนึ่งบัญชีที่ตรงกับตัวเลขที่แสดง:",
      rankingNote: "นับเฉพาะออเดอร์ที่ปิดแล้วของ XAUUSD และคู่เงิน FX จัดอันดับเฉพาะบัญชีที่มีอย่างน้อย 5 ล็อต และ 20 ออเดอร์ หมายเลขบัญชีถูกซ่อนบางส่วน สัญลักษณ์ถ้วยแสดง 5 อันดับที่ได้รับรางวัล บัญชีที่ขาดทุนไม่สามารถรับรางวัลด้านกำไรได้",

      rulesTitle: "เงื่อนไขหลัก",
      termsLink: "ข้อกำหนดและเงื่อนไขฉบับเต็ม",
      rules: [
        "เฉพาะบัญชี MT5 Pro ใหม่ที่เปิดในประเทศไทยตั้งแต่วันที่ 1 มกราคม 2027 เป็นต้นไป",
        "นับเฉพาะออเดอร์ที่ปิดแล้วของ XAUUSD และคู่เงิน FX บัญชีต้องมีอย่างน้อย 5 ล็อต และ 20 ออเดอร์ จึงจะได้รับการจัดอันดับ",
        "เงินรางวัลจ่ายเป็นเงินสดเข้า Safe ของผู้ชนะ ภายใน 14 วันหลังสิ้นสุดการแข่งขัน",
        "ใช้กลยุทธ์การเทรดได้ทุกรูปแบบ ยกเว้นกลยุทธ์ที่ห้ามไว้ในข้อกำหนดและเงื่อนไขฉบับเต็ม"
      ],

      termsTitle: "ข้อกำหนดและเงื่อนไข",
      termsIntro: "Double Win Challenge, 4 มกราคม – 26 มีนาคม 2027",
      termsUpdatedText: "อัปเดตล่าสุด: {date}",
      termsSoon: "ข้อกำหนดและเงื่อนไขฉบับเต็มจะเผยแพร่ที่นี่ก่อนวันที่ 4 มกราคม 2027",

      risk: "การเทรดมีความเสี่ยง ไม่ใช่คำแนะนำในการลงทุน เงินทุนของคุณมีความเสี่ยง"
    }
  }
};
