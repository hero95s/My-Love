const preset = document.getElementById("preset");
const questionInput = document.getElementById("question");
const askBtn = document.getElementById("askBtn");
const answerEl = document.getElementById("answer");
const copyBtn = document.getElementById("copyBtn");
const shareBtn = document.getElementById("shareBtn");
const clearBtn = document.getElementById("clearBtn");
const heartsLayer = document.getElementById("heartsLayer");

/* ردود جاهزة */
const rules = [
  {
    keys: ["شكد تحبني", "شكد تحبيني", "تحبني شكد", "تحبيني شكد"],
    answers: [
      "بكدددددد الدنيااااااا كلهااااااا 💖🌍",
      "بكد العاااااااالم كله 😍🌎",
      "بكد الكووووووون والنجوم ✨🌌",
      "أحبّك أكثر من عدد نجوم السما ✨💗",
      "أحبّك حبّ يدوّخ… مو طبيعي 😵‍💫💞",
      "بكد ما تنبض القلوب… أحبّك 💓💓💓",
      "بكد ما يلمع القمر بالليل… أحبّك 🌙💗",
      "أحبّك من هنا لباجر وبعد أكثر 😭💘",
      "أحبّك قد ما بالبحر مي… وزود 🌊❤️",
      "أحبّك قد ما بالورد عطر 🌹💗",
      "أحبّك قد ما بالشمس نور ☀️💖",
      "أحبّك قد ما بالشتا مطر 🌧️💞",
      "أحبّك قد ما بالنار دفى 🔥💗",
      "أحبّك قد ما بالهوى نفس 💨❤️",
      "أحبّك قد ما بالعين دمع… من الشوق 😭💘",
      "أحبّك قد الدنيا مرتين… وثلاث 💖💖💖",
      "أحبّك أكثر من أي كلمة تنگال 😌💗",
      "أحبّك لحد ما تنتهي الحروف… والحروف ما تنتهي ✍️💞",
      "إذا الحب ينقاس… فحبي إلك خارج القياس 📏🚫💘",
      "أحبّك حب لو ينكتب يصير كتاب كامل 📚💗",
      "أحبّك كثر ما أگدر… وأضعاف ما أگدر 😅❤️",
      "أحبّك بكل دقيقة… بكل ثانية… بكل نبضة ⏱️💓",
      "أحبّك قد ما تتخيل… وقد ما ما تتخيل 😍💖",
      "أحبّك قد الغلا كله… وغلاك فوق الغلا 💘",
      "أحبّك حب يخلي الدنيا تبتسم 😊💗",
      "أحبّك… وبس (وهاي أقوى جواب) 😌❤️"
    ],
    hearts: 32
  },
  {
    keys: ["مشتاقلي", "مشتاقلي؟", "مشتاق الي", "اشتقتلي", "اشتكتلي"],
    answers: [
      "كلش كلش هواااية 😭💗",
      "اشتياق يهدّ جبال… وينك؟ 💘",
      "إذا الشوق ينقاس… أنا صفر والباقي كله إلي 😅❤️"
    ],
    hearts: 22
  },
  {
    keys: ["شنو أكثر شي تحبه بي", "شنو اكثر شي تحبه بي", "شنو تحب بي", "شنو تعجبك بي"],
    answers: [
      "عيونك… بها وطن كامل ✨👀💗",
      "ضحكتك… تسوي عيد ❤️😄",
      "قلبك… نادر مثل الماس 💎💘"
    ],
    hearts: 18
  },
  {
    keys: ["تغار علي", "تغار عليّ", "تغار"],
    answers: [
      "أغار… بس بطريقة حلوة، لأن أحبّك 💗🙂",
      "إي أغار! لأن انتِ إلي وبس 😌❤️",
      "أغار من الهوا إذا لمسچ 😅💘"
    ],
    hearts: 20
  },
  {
    keys: ["اذا زعلت", "إذا زعلت", "من تزعل", "من تزعلي"],
    answers: [
      "أجي أتصالح فوراً… لأن زعلك غالي 😔💗",
      "أعتذر وأدلّعك… وبعدين نضحك 😄💞",
      "أبوس راسچ وأكول: سامحيني 💘"
    ],
    hearts: 16
  },
  {
    keys: ["تريد تبقى وياي", "تبقى وياي", "تروح", "تتركني"],
    answers: [
      "أبقى وياچ… طول العمر 💍💗",
      "وين أروح؟ انتي بيتي ❤️🏡",
      "أبقى… وأخلي الدنيا كلها تروح 😌💘"
    ],
    hearts: 24
  },
  {
    keys: ["شكد أغليك", "شكد اغليك", "غالي", "اغلى"],
    answers: [
      "أغليچ أغلى من روحي 💗",
      "انتي عندي رقم واحد… والباقي ولا شي 💘",
      "أغليچ لدرجة أخاف عليچ من نفسي 😅❤️"
    ],
    hearts: 20
  }
];

const genericAnswers = [
  "سؤالك حلو… وجوابه: أحبچ هواية 💗✨",
  "إذا هذا سؤال حب… فالجواب أكيد: انتي كلشي ❤️",
  "الجواب المختصر: مشتاق… والجواب الطويل: كلش كلش هواااية 💘"
];

function normalize(str){
  return (str || "")
    .toLowerCase()
    .replace(/[؟?]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function pick(arr){
  return arr[Math.floor(Math.random() * arr.length)];
}

function findRule(q){
  const n = normalize(q);
  return rules.find(r => r.keys.some(k => n.includes(normalize(k))));
}

function setAnswer(text){
  answerEl.textContent = text;
  answerEl.animate(
    [{ transform: "translateY(6px)", opacity: 0.2 }, { transform: "translateY(0)", opacity: 1 }],
    { duration: 220, easing: "ease-out" }
  );
}

function popHearts(count = 18){
  const emojis = ["💖","💘","💗","💕","❤️","✨","😍","💞"];
  const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
  const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);

  for (let i = 0; i < count; i++){
    const el = document.createElement("div");
    el.className = "heart";
    el.textContent = pick(emojis);
    const left = Math.random() * (vw - 20);
    const top = vh - (Math.random() * 80);
    const size = 16 + Math.random() * 18;
    const dur = 2200 + Math.random() * 1800;
    const delay = Math.random() * 220;

    el.style.left = left + "px";
    el.style.top = top + "px";
    el.style.fontSize = size + "px";
    el.style.animationDuration = dur + "ms";
    el.style.animationDelay = delay + "ms";

    heartsLayer.appendChild(el);

    setTimeout(() => el.remove(), dur + delay + 200);
  }
}

function answerQuestion(){
  const q = questionInput.value.trim();
  if (!q){
    setAnswer("اكتب سؤال أولاً 😉💗");
    popHearts(10);
    return;
  }

  const rule = findRule(q);
  if (rule){
    setAnswer(pick(rule.answers));
    popHearts(rule.hearts);
  } else {
    setAnswer(pick(genericAnswers));
    popHearts(14);
  }
}

preset.addEventListener("change", () => {
  if (preset.value){
    questionInput.value = preset.value;
    answerQuestion();
  }
});

askBtn.addEventListener("click", answerQuestion);

questionInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter"){
    answerQuestion();
  }
});

copyBtn.addEventListener("click", async () => {
  try{
    await navigator.clipboard.writeText(answerEl.textContent);
    setAnswer("تم النسخ ✅💗");
    popHearts(10);
  }catch{
    setAnswer("ما كدرت أنسخ… جرّب يدويًا 🥲");
  }
});

shareBtn.addEventListener("click", async () => {
  const text = `سؤالي: ${questionInput.value}\nالجواب: ${answerEl.textContent}`;
  if (navigator.share){
    try{
      await navigator.share({ text });
      popHearts(12);
    }catch{}
  } else {
    try{
      await navigator.clipboard.writeText(text);
      setAnswer("جهازك ما يدعم المشاركة… نسختها بدلًا عنها ✅💞");
      popHearts(12);
    }catch{
      setAnswer("ماكو مشاركة ولا نسخ مدعوم 😅");
    }
  }
});

clearBtn.addEventListener("click", () => {
  questionInput.value = "";
  preset.value = "";
  setAnswer("اكتب سؤال حتى يظهر الجواب هنا… 💗");
  popHearts(8);
});

// قلوب ترحيبية
setTimeout(() => popHearts(14), 400);


/* ===== Love Modal Logic ===== */
const loveAskOpen = document.getElementById("loveAskOpen");
const loveModal = document.getElementById("loveModal");
const loveModalBackdrop = document.getElementById("loveModalBackdrop");
const loveModalClose = document.getElementById("loveModalClose");
const loveModalMsg = document.getElementById("loveModalMsg");
const loveModalActions = document.getElementById("loveModalActions");
const btnSimpleLove = document.getElementById("btnSimpleLove");
const btnCrazyLove = document.getElementById("btnCrazyLove");

let loveStep = 0;

// تسلسل رسائل (وهكذا)
const loveFlow = [
  { msg: "قولي الصدك… تحبيني؟ 😌💗", hearts: 16 },
  { msg: "هاي ليش متعشقيني؟ 😭💞", hearts: 18 },
  { msg: "يعني متحبيني بكد الدنيا؟ 🥺🌍💗", hearts: 22 },
  { msg: "لا لا… لازم أحبكككك أكثر 😤💘", hearts: 26 },
  { msg: "زين وعد… تبقين وياي للابد؟ 💍💗", hearts: 24 },
  { msg: "إذا تحبيني… دزيلي قلب هسه 😳❤️", hearts: 20 },
  { msg: "تراني أغار… لا تتأخرين عليّ 😌💘", hearts: 20 }
];

function openLoveModal(){
  loveModal.classList.add("show");
  loveModal.setAttribute("aria-hidden", "false");
  loveStep = 0;
  loveModalMsg.textContent = loveFlow[loveStep].msg;
  popHearts(loveFlow[loveStep].hearts);
}

function closeLoveModal(){
  loveModal.classList.remove("show");
  loveModal.setAttribute("aria-hidden", "true");
}

function swapButtons(){
  const first = loveModalActions.children[0];
  const second = loveModalActions.children[1];
  loveModalActions.insertBefore(second, first);
}

function nextLoveStep(customMsg){
  loveStep = (loveStep + 1) % loveFlow.length;

  if (customMsg){
    loveModalMsg.textContent = customMsg;
    popHearts(22);
  } else {
    loveModalMsg.textContent = loveFlow[loveStep].msg;
    popHearts(loveFlow[loveStep].hearts);
  }

  swapButtons();
}

loveAskOpen.addEventListener("click", openLoveModal);
loveModalBackdrop.addEventListener("click", closeLoveModal);
loveModalClose.addEventListener("click", closeLoveModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && loveModal.classList.contains("show")) closeLoveModal();
});

// زر "أحبك" = كل مرة رسالة مختلفة مثل ما طلبت
btnSimpleLove.addEventListener("click", () => {
  if (loveStep === 0) nextLoveStep("هاي ليش متعشقيني؟ 😭💞");
  else if (loveStep === 1) nextLoveStep("يعني متحبيني بكد الدنيا؟ 🥺🌍💗");
  else if (loveStep === 2) nextLoveStep("هاااا؟ جاوبي بصراحة 😤💘");
  else nextLoveStep();
});

// زر "أحبكككك..." = دلع قوي + تبديل أماكن
btnCrazyLove.addEventListener("click", () => {
  nextLoveStep("اييييي هيچ أحبج! أحبج حب مو طبيعي 😍💖");
});
