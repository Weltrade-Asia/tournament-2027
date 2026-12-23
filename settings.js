// ============================================================
//  CONTEST SETTINGS - edit only the text between "quotes".
//  The daily scores are NOT here. They are in ranking.csv.
// ============================================================
const SETTINGS = {
  // true  = show the made-up accounts at the bottom of this file
  // false = show the real scores from ranking.csv
  sampleData: false,

  defaultLanguage: "th",          // "th" or "en"

  registerUrl: "",                // paste the registration form link here
  termsUrl: "",                   // paste the terms and conditions link here

  start: "2027-01-04T00:00:00+07:00",
  end:   "2027-02-26T23:59:59+07:00",

  prizes: [1000, 500, 250, 150, 100],   // USD, places 1 to 5 in each category
  minLots: 5,
  minPositions: 20,

  // ---------- PAGE TEXTS ----------
  text: {
    en: {
      slogan: "Win for profit. Win for volume.",
      intro: "4 January – 26 February 2027. 10 traders share USD 4,000 in cash.",
      join: "Join now",
      seeRanking: "See the ranking",
      startsIn: "Starts in {n} days",
      daysLeft: "{n} days left",
      ended: "The challenge has ended",
      profit: "Top profit",
      volume: "Top volume",
      profitUnit: "Profit, %",
      volumeUnit: "Volume, lots",
      prizesTitle: "Prizes",
      prizesNote: "The same five prizes in each category. One trader can win in both. Prizes are paid in cash to your Safe.",
      places: ["1st place", "2nd place", "3rd place", "4th place", "5th place"],
      each: "in each category",
      howTitle: "How to join",
      steps: [
        ["Open a new MT5 Pro account", "Opened after 1 January 2027. New and existing clients in Thailand can take part."],
        ["Deposit at least USD 200", "Make a new deposit to this account."],
        ["Register", "One account per client."],
        ["Trade at least 5 lots and 20 positions", "Between 4 January and 26 February 2027."]
      ],
      register: "Register for the challenge",
      registerSoon: "Registration opens soon",
      rankingTitle: "Live ranking",
      updated: "Updated daily. Last update: {d}",
      updatedSample: "Updated daily",
      place: "Place", account: "Account", prize: "Prize",
      findLabel: "Check your place",
      findPlaceholder: "MT5 Pro account number",
      findButton: "Check",
      notFound: "Please check your account number and try again. New accounts appear after the next daily update.",
      notYet: "{a} is not ranked yet: {l} of {ml} lots, {p} of {mp} positions.",
      found: "{a}: place {r1} for profit, place {r2} for volume.",
      rankingRule: "Only accounts with at least 5 lots and 20 positions are ranked. Account numbers are partly hidden.",
      empty: "The ranking appears when the first accounts reach 5 lots and 20 positions.",
      loadError: "The ranking could not be loaded. Please try again later.",
      showAll: "Show all",
      rulesTitle: "Main conditions",
      rules: [
        "Only new MT5 Pro accounts registered in Weltrade Thailand can take part.",
        "Each client can register one account.",
        "Manipulative, abusive or illegal trading strategies lead to disqualification and loss of any prize."
      ],
      terms: "Full terms and conditions",
      termsSoon: "Full terms and conditions will be published here before the start.",
      datesTitle: "Key dates",
      dates: [
        ["Challenge", "4 January – 26 February 2027"],
        ["Results", "To be announced"],
        ["Prize payout", "To be announced"]
      ],
      risk: "Trading involves risk. Not investment advice. Capital at risk.",
      sample: "Preview with sample data. These are not real results."
    },
    th: {
      slogan: "ชนะด้วยกำไร ชนะด้วยวอลุ่ม",
      intro: "4 มกราคม – 26 กุมภาพันธ์ 2027 เทรดเดอร์ 10 คน แบ่งเงินรางวัลรวม USD 4,000",
      join: "เข้าร่วมเลย",
      seeRanking: "ดูอันดับ",
      startsIn: "เริ่มในอีก {n} วัน",
      daysLeft: "เหลืออีก {n} วัน",
      ended: "การแข่งขันสิ้นสุดแล้ว",
      profit: "กำไรสูงสุด",
      volume: "วอลุ่มสูงสุด",
      profitUnit: "กำไร, %",
      volumeUnit: "วอลุ่ม, ล็อต",
      prizesTitle: "รางวัล",
      prizesNote: "แต่ละประเภทมี 5 รางวัลเท่ากัน เทรดเดอร์หนึ่งคนสามารถชนะได้ทั้งสองประเภท เงินรางวัลจ่ายเป็นเงินสดเข้า Safe ของคุณ",
      places: ["อันดับ 1", "อันดับ 2", "อันดับ 3", "อันดับ 4", "อันดับ 5"],
      each: "ในแต่ละประเภท",
      howTitle: "วิธีเข้าร่วม",
      steps: [
        ["เปิดบัญชี MT5 Pro ใหม่", "บัญชีที่เปิดหลังวันที่ 1 มกราคม 2027 ทั้งลูกค้าใหม่และลูกค้าปัจจุบันในประเทศไทยเข้าร่วมได้"],
        ["ฝากเงินขั้นต่ำ USD 200", "ฝากเงินใหม่เข้าบัญชีนี้"],
        ["ลงทะเบียน", "ลูกค้าหนึ่งคนต่อหนึ่งบัญชี"],
        ["เทรดอย่างน้อย 5 ล็อต และ 20 โพ⁠ซิ⁠ชัน", "ระหว่างวันที่ 4 มกราคม – 26 กุมภาพันธ์ 2027"]
      ],
      register: "ลงทะเบียนเข้าแข่งขัน",
      registerSoon: "เปิดลงทะเบียนเร็ว ๆ นี้",
      rankingTitle: "อันดับล่าสุด",
      updated: "อัปเดตทุกวัน อัปเดตล่าสุด: {d}",
      updatedSample: "อัปเดตทุกวัน",
      place: "อันดับ", account: "บัญชี", prize: "รางวัล",
      findLabel: "ตรวจสอบอันดับของคุณ",
      findPlaceholder: "หมายเลขบัญชี MT5 Pro",
      findButton: "ตรวจสอบ",
      notFound: "กรุณาตรวจสอบหมายเลขบัญชีแล้วลองอีกครั้ง บัญชีใหม่จะแสดงหลังการอัปเดตประจำวันครั้งถัดไป",
      notYet: "{a} ยังไม่ได้รับการจัดอันดับ: {l} จาก {ml} ล็อต, {p} จาก {mp} โพ⁠ซิ⁠ชัน",
      found: "{a}: อันดับ {r1} ด้านกำไร, อันดับ {r2} ด้านวอลุ่ม",
      rankingRule: "จัดอันดับเฉพาะบัญชีที่เทรดอย่างน้อย 5 ล็อต และ 20 โพ⁠ซิ⁠ชัน หมายเลขบัญชีถูกซ่อนบางส่วน",
      empty: "อันดับจะแสดงเมื่อมีบัญชีแรกที่เทรดครบ 5 ล็อต และ 20 โพ⁠ซิ⁠ชัน",
      loadError: "ไม่สามารถโหลดอันดับได้ กรุณาลองใหม่ภายหลัง",
      showAll: "แสดงทั้งหมด",
      rulesTitle: "เงื่อนไขหลัก",
      rules: [
        "เฉพาะบัญชี MT5 Pro ใหม่ที่ลงทะเบียนกับ Weltrade ประเทศไทยเท่านั้น",
        "ลูกค้าหนึ่งคนลงทะเบียนได้หนึ่งบัญชี",
        "การใช้กลยุทธ์การเทรดที่บิดเบือน ไม่เป็นธรรม หรือผิดกฎหมาย จะถูกตัดสิทธิ์และไม่ได้รับรางวัล"
      ],
      terms: "ข้อกำหนดและเงื่อนไขฉบับเต็ม",
      termsSoon: "ข้อกำหนดและเงื่อนไขฉบับเต็มจะเผยแพร่ที่นี่ก่อนเริ่มการแข่งขัน",
      datesTitle: "วันสำคัญ",
      dates: [
        ["การแข่งขัน", "4 มกราคม – 26 กุมภาพันธ์ 2027"],
        ["ประกาศผล", "จะแจ้งให้ทราบภายหลัง"],
        ["จ่ายเงินรางวัล", "จะแจ้งให้ทราบภายหลัง"]
      ],
      risk: "การเทรดมีความเสี่ยง ไม่ใช่คำแนะนำในการลงทุน เงินทุนของคุณมีความเสี่ยง",
      sample: "ตัวอย่างพร้อมข้อมูลจำลอง ไม่ใช่ผลการแข่งขันจริง"
    }
  }
};

// Made-up accounts for the preview. Same format as ranking.csv.
const SAMPLE = `account,profit_percent,lots,positions
10****01,64.2,18.4,96
10****02,51.7,7.9,41
10****03,43.5,52.6,210
10****04,38.1,12.3,64
10****05,29.8,9.5,38
10****06,24.4,88.1,342
10****07,19.6,31.7,128
10****08,15.2,6.2,27
10****09,11.9,44.0,187
10****10,8.3,23.8,75
10****11,4.7,15.1,59
10****12,-2.6,61.4,265
10****13,-7.1,10.6,33
10****14,33.0,3.2,14
`;
