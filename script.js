// ====== SETTINGS YOU CAN EDIT ======
const OPENING_DURATION_MS = 1800; // how long opening animation plays

// Example: assets/luck-1.gif ... assets/luck-10.gif
const luckImagePath = (n) => `assets/luck-${n}.gif`;

// Meanings for each lucky number (1–10)
const luckMeanings = {
  1: "新年快乐 ซินเหนียนไคว่เล่อ สวัสดีปีใหม่ / สุขสันต์วันปีใหม่",
  2: "新正如意 新年发财  ซินเจิ้งหรูอี้ ซินเหนียนฟาไฉ คิดหวังสิ่งใดขอให้สมปรารถนาในวันปีใหม่ มีความสุขโชคดีร่ำรวยตลอดปี",
  3: "春节快乐  ชุนเจี๋ยไคว่เล่อ สุขสันต์วันตรุษจีน",
  4: "四季平安  ซื่จี้ผิงอัน ขอให้ปลอดภัยตลอดปี",
  5: "祝你健康  จู้หนี่เจี้ยนคัง  ขอให้คุณสุขภาพดี",
  6: "年年有馀 เหนียนเหนียนโหย่วหยูว  ขอให้เจริญรุ่งเรืองยิ่ง ๆ ขึ้นไป",
  7: "幸福如意 ซิ่งฝูหรูอี้  ขอให้มีความสุขสมปรารถนา",
  8: "年年有余  เหนียนเหนียนโหย่วอวี๋  เหลือกินเหลือใช้ทุกปี",
  9: "万事如意 心想事成  ว่านซื่อหรูอี้ ซินเสี่ยงซื่อเฉิง  ขอให้ทุกอย่างราบรื่น คิดสิ่งใดขอให้สมปรารถนา",
  10:"合家平安 ( เหอเจียผิงอัน ) ขอให้ครอบครัวอยู่เย็นเป็นสุข",
  11:"月月涨工资 ( เยวี่ยเยวี่ยจั่งกงจือ ) ขอให้เงินเดือนขึ้น"
};

// ====== ELEMENTS ======
const badge = document.getElementById("statusBadge");

const stageClosed  = document.getElementById("stageClosed");
const stageOpening = document.getElementById("stageOpening");
const stageResult  = document.getElementById("stageResult");

const openBtn  = document.getElementById("openBtn");
const againBtn = document.getElementById("againBtn");
const shareBtn = document.getElementById("shareBtn");

const luckImg     = document.getElementById("luckImg");
const luckTitle   = document.getElementById("luckTitle");
const luckMeaning = document.getElementById("luckMeaning");

// ====== HELPERS ======
function showStage(which){
  stageClosed.classList.remove("active");
  stageOpening.classList.remove("active");
  stageResult.classList.remove("active");
  which.classList.add("active");
}

function setBadge(text){
  badge.textContent = text;
}

function randomLuckNumber(){
  return Math.floor(Math.random() * 11) + 1; // 1..10
}

function applyResult(n){
  luckImg.src = luckImagePath(n);
  luckImg.alt = `Luck number ${n}`;
  luckTitle.textContent = `Lucky Number: ${n}`;
  luckMeaning.textContent = luckMeanings[n] || "No meaning set for this number yet.";
}

async function copyToClipboard(text){
  try{
    await navigator.clipboard.writeText(text);
    shareBtn.textContent = "✅ Copied!";
    setTimeout(() => (shareBtn.textContent = "📋 Copy Result"), 1200);
  }catch(e){
    alert("Clipboard copy failed. Your browser may block it.\n\n" + text);
  }
}

// ====== FLOW ======
let currentResult = null;
let isOpening = false;

openBtn.addEventListener("click", () => {
  if(isOpening) return;

  isOpening = true;
  openBtn.disabled = true;
  setBadge("Opening...");

  showStage(stageOpening);

  // Choose the luck number now, reveal after animation duration
  currentResult = randomLuckNumber();

  setTimeout(() => {
    applyResult(currentResult);
    showStage(stageResult);
    setBadge("Result");
    isOpening = false;
  }, OPENING_DURATION_MS);
});

againBtn.addEventListener("click", () => {
  currentResult = null;
  openBtn.disabled = false;
  setBadge("Ready");
  showStage(stageClosed);
});

shareBtn.addEventListener("click", () => {
  const n = currentResult ?? "?";
  const meaning = (currentResult && luckMeanings[currentResult]) ? luckMeanings[currentResult] : "";
  const text = `🧧 Red Envelope Luck\nLucky Number: ${n}\nMeaning: ${meaning}`;
  copyToClipboard(text);
});

// Initial
setBadge("Ready");
showStage(stageClosed);