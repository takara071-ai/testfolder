// 特別物語のリンク先は、公開時にこの1か所だけ変更してください。
const SPECIAL_STORY_URL = "#";
const STORAGE_KEY = "pearl-tea-manor-collection-v1";
const GUEST_HISTORY_KEY = "pearl-tea-manor-guests-v1";

// 館を訪れる5人のお客様データ。
const guests = [
  { name: "美咲", concern: "新しい一歩を踏み出したいのに、自信が持てずにいます。" },
  { name: "雨宮", concern: "忙しい日々が続き、心をゆっくり休ませる時間を探しています。" },
  { name: "小春", concern: "大切な人とのすれ違いを、もう一度やさしく結び直したいそうです。" },
  { name: "朔", concern: "周りの期待ではなく、自分らしい答えを見つけたいと願っています。" },
  { name: "千景", concern: "終わってしまったことを手放し、明日から始め直したいそうです。" },
];

const teas = [
  { name: "神戸アールグレイ", note: "凛とした柑橘の香り", affinity: 0 },
  { name: "ローズティー", note: "花びらのやさしい余韻", affinity: 2 },
  { name: "月夜のダージリン", note: "静かで深い月夜の香り", affinity: 3 },
];

const words = [
  "あなたの一歩を、心から信じています",
  "焦らなくても大丈夫。心の声を聴いて",
  "新しい朝は、きっと何度でも訪れます",
];

const pearlTypes = [
  { name: "勇気の碧い真珠", className: "pearl-blue", description: "迷いの中でも一歩を選ぶ、静かな勇気を宿した真珠です。" },
  { name: "癒やしの白い真珠", className: "pearl-white", description: "張りつめた心をほどき、穏やかな時間へ導く真珠です。" },
  { name: "ご縁の桜色真珠", className: "pearl-pink", description: "人と人の想いをやさしく結び、温かなご縁を育てる真珠です。" },
  { name: "本質を映す月光真珠", className: "pearl-moon", description: "心の奥にある本当の願いを、月明かりのように映す真珠です。" },
  { name: "再生の虹色真珠", className: "pearl-rainbow", description: "過ぎた日を光に変え、新しい始まりを祝福する真珠です。" },
];

const game = { guest: null, tea: null, word: null, pearl: null };
const screens = document.querySelectorAll(".screen");

// 指定された画面だけを表示します。
function showScreen(id) {
  screens.forEach((screen) => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (id === "collection") renderCollection();
}

// 未登場のお客様からランダムに選び、全員登場したら履歴をリセットします。
function chooseGuest() {
  let history;
  try { history = JSON.parse(localStorage.getItem(GUEST_HISTORY_KEY) || "[]"); } catch { history = []; }
  let available = guests.map((_, index) => index).filter((index) => !history.includes(index));
  if (!available.length) { history = []; available = guests.map((_, index) => index); }
  const index = available[Math.floor(Math.random() * available.length)];
  history.push(index);
  localStorage.setItem(GUEST_HISTORY_KEY, JSON.stringify(history));
  game.guest = guests[index];
  document.querySelector("#guestName").textContent = `${game.guest.name} 様`;
  document.querySelector("#guestConcern").textContent = game.guest.concern;
  document.querySelector("#guestInitial").textContent = game.guest.name.charAt(0);
  document.querySelector("#wordsGuestName").textContent = game.guest.name;
}

function startStory() {
  game.tea = null; game.word = null; game.pearl = null;
  chooseGuest();
  document.querySelectorAll(".tea-card").forEach((card) => card.classList.remove("selected"));
  document.querySelectorAll(".tea-card").forEach((card) => card.setAttribute("aria-checked", "false"));
  document.querySelector("#toWords").disabled = true;
  showScreen("guest");
}

// 紅茶カードをJavaScriptのデータから生成します。
document.querySelector("#teaList").innerHTML = teas.map((tea, index) => `
  <button class="tea-card" type="button" role="radio" aria-checked="false" data-tea="${index}">
    <span class="tea-cup" aria-hidden="true"></span><h3>${tea.name}</h3><p>${tea.note}</p>
  </button>`).join("");

document.querySelector("#wordList").innerHTML = words.map((word, index) =>
  `<button class="word-button" type="button" data-word="${index}">${word}</button>`
).join("");

document.querySelectorAll(".tea-card").forEach((card) => card.addEventListener("click", () => {
  game.tea = teas[Number(card.dataset.tea)];
  document.querySelectorAll(".tea-card").forEach((item) => {
    const selected = item === card;
    item.classList.toggle("selected", selected);
    item.setAttribute("aria-checked", String(selected));
  });
  document.querySelector("#toWords").disabled = false;
}));

// お客様・紅茶・言葉の組み合わせを使い、5種類の真珠から決定します。
function createPearl(wordIndex) {
  game.word = words[wordIndex];
  const guestIndex = guests.indexOf(game.guest);
  const pearlIndex = (guestIndex + game.tea.affinity + wordIndex * 2) % pearlTypes.length;
  const type = pearlTypes[pearlIndex];
  game.pearl = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    ...type,
    date: new Intl.DateTimeFormat("ja-JP", { year: "numeric", month: "long", day: "numeric" }).format(new Date()),
    tea: game.tea.name,
    word: game.word,
  };
  const pearl = document.querySelector("#bornPearl");
  pearl.className = `pearl pearl-large ${type.className}`;
  document.querySelector("#pearlName").textContent = type.name;
  document.querySelector("#pearlDescription").textContent = type.description;
  document.querySelector("#pearlDate").textContent = game.pearl.date;
  document.querySelector("#pearlTea").textContent = game.pearl.tea;
  document.querySelector("#pearlWord").textContent = game.pearl.word;
  document.querySelector("#savePearl").disabled = false;
  document.querySelector("#savePearl").textContent = "コレクションに保存する";
  document.querySelector("#saveMessage").textContent = "";
  showScreen("birth");
}

document.querySelectorAll(".word-button").forEach((button) => button.addEventListener("click", () => createPearl(Number(button.dataset.word))));
document.querySelector("#toWords").addEventListener("click", () => showScreen("words"));

function getCollection() {
  try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); return Array.isArray(value) ? value : []; }
  catch { return []; }
}

document.querySelector("#savePearl").addEventListener("click", (event) => {
  if (!game.pearl) return;
  const collection = getCollection();
  if (!collection.some((pearl) => pearl.id === game.pearl.id)) collection.unshift(game.pearl);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
  event.currentTarget.disabled = true;
  event.currentTarget.textContent = "保存しました";
  document.querySelector("#saveMessage").textContent = "真珠をコレクションへ大切に納めました。";
});

// 保存済みの真珠を一覧に描画します。
function renderCollection() {
  const collection = getCollection();
  const list = document.querySelector("#collectionList");
  if (!collection.length) {
    list.innerHTML = `<div class="empty-state"><div class="pearl pearl-white" aria-hidden="true"></div><p>まだ真珠は生まれていません</p><button class="secondary-button" type="button" data-empty-start>今日の物語をはじめる</button></div>`;
    list.querySelector("[data-empty-start]").addEventListener("click", startStory);
    return;
  }
  list.innerHTML = collection.map((pearl) => `
    <article class="collection-card"><div class="pearl ${pearl.className}" aria-hidden="true"></div>
      <p class="card-label">PEARL</p><h3>${pearl.name}</h3><p>生まれた日　${pearl.date}</p><p>紅茶　${pearl.tea}</p><p>込められた言葉　「${pearl.word}」</p>
    </article>`).join("");
}

document.querySelectorAll("[data-screen]").forEach((button) => button.addEventListener("click", () => showScreen(button.dataset.screen)));
document.querySelectorAll("[data-action='start'],[data-action='story']").forEach((button) => button.addEventListener("click", startStory));
document.querySelectorAll(".special-link").forEach((link) => link.href = SPECIAL_STORY_URL);
