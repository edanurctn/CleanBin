// ---------- Data ----------
const categories = [
  {
    id: "plastik",
    title: "Plastik",
    where: "Plastik atık kutusu / geri dönüşüm kutusu",
    dont: ["Kirli/yağlı plastikler", "Kimyasal bulaşmış ambalajlar"],
    tips: ["Şişeyi mümkünse sıkıştır.", "Kapağı ayrı atma kuralı bölgeye göre değişebilir; yerel yönlendirmeyi kontrol et."]
  },
  {
    id: "cam",
    title: "Cam",
    where: "Cam atık kutusu",
    dont: ["Ayna, porselen, seramik", "Isıya dayanıklı cam (borcam türleri)"],
    tips: ["Kırıkları güvenli şekilde sar.", "Kapak/metal parça ayrıştırılabiliyorsa ayır."]
  },
  {
    id: "kagit",
    title: "Kağıt / Karton",
    where: "Kağıt-karton atık kutusu",
    dont: ["Islak/yağlı kağıt", "Mendil/peçete (çoğu yerde geri dönüşmez)"],
    tips: ["Kartonları katla.", "Zımba/klips varsa çıkarabiliyorsan çıkar."]
  },
  {
    id: "metal",
    title: "Metal",
    where: "Metal (veya ambalaj) atık kutusu",
    dont: ["Tehlikeli kimyasal kapları", "Aşırı kirli metal ambalajlar"],
    tips: ["Konserve kutusunu durula.", "Keskin kenarlara dikkat et."]
  },
  {
    id: "organik",
    title: "Organik",
    where: "Organik/kompost kutusu (varsa) veya belediye yönergesi",
    dont: ["Plastik poşet", "Karışık ambalajlar"],
    tips: ["Kompost varsa organikler değerlidir.", "Koku için kapağı kapalı tut."]
  },
  {
    id: "elektronik",
    title: "Elektronik Atık",
    where: "E-atık toplama noktaları / belediye / yetkili firmalar",
    dont: ["Normal çöp kutusu"],
    tips: ["Cihazları kırmadan teslim et.", "Kişisel veri içeren cihazları sıfırla."]
  },
  {
    id: "pil",
    title: "Pil",
    where: "Pil toplama kutuları (market/okul/kurumlar)",
    dont: ["Normal çöp kutusu"],
    tips: ["Kutupta kısa devre olmaması için bantlayabilirsin.", "Akü türleri ayrı kategoride olabilir."]
  },
  {
    id: "ilac",
    title: "İlaç",
    where: "Eczaneler / belediye yönlendirmesi (iade/toplama)",
    dont: ["Lavabo/tuvalete dökmek", "Normal çöp kutusu"],
    tips: ["Son kullanımı geçen ilaçları ayrı bir poşette biriktir.", "Şurup vb. sıvıları dökmeyip teslim et."]
  }
];

// basit anahtar kelime -> kategori yönlendirmesi
const keywords = [
  { k: ["şişe", "pet"], suggest: ["plastik", "cam"] },
  { k: ["kavanoz"], suggest: ["cam"] },
  { k: ["kutu", "konserve"], suggest: ["metal"] },
  { k: ["karton", "kâğıt", "kağıt", "defter", "gazete"], suggest: ["kagit"] },
  { k: ["pil", "batarya"], suggest: ["pil", "elektronik"] },
  { k: ["telefon", "laptop", "bilgisayar", "kulaklık"], suggest: ["elektronik"] },
  { k: ["ilaç", "şurup"], suggest: ["ilac"] },
  { k: ["yemek", "çöp", "organik", "kabuk"], suggest: ["organik"] }
];

const tips = [
  { title: "Yanlış ayrıştırma neden sorun?", text: "Yanlış atılan atıklar, geri dönüşüm hattında tüm partinin kirlenmesine yol açabilir. Bu da geri dönüşümü zorlaştırır." },
  { title: "Temiz ambalaj daha değerlidir", text: "Geri dönüşüme gidecek ambalajların çok kirli olmaması süreci kolaylaştırır. Kısaca durulamak yeterli olabilir." },
  { title: "E-atık & pil ayrı toplanmalı", text: "Pil ve elektronik atıklar çevreye zararlı maddeler içerebilir. Toplama noktalarına teslim etmek en doğrusudur." },
  { title: "Azalt - Yeniden Kullan - Geri Dönüştür", text: "En iyi atık, hiç oluşmayandır. Tek kullanımlıkları azaltmak en büyük katkıdır." }
];

const quiz = [
  { q: "Pet şişe genellikle hangi kategoriye girer?", a: ["Cam", "Plastik", "Metal", "Organik"], correct: 1 },
  { q: "Piller nereye atılmalıdır?", a: ["Normal çöp", "Pil toplama kutusu", "Cam kutusu", "Kâğıt kutusu"], correct: 1 },
  { q: "Kirli/yağlı kâğıt çoğu durumda ne yapılır?", a: ["Kâğıt geri dönüşümüne atılır", "Cam kutusuna atılır", "Geri dönüşüme uygun değildir", "Metal kutusuna atılır"], correct: 2 },
  { q: "Ayna/seramik gibi ürünler genelde hangi kutuya atılmaz?", a: ["Cam kutusu", "Organik kutu", "Pil kutusu", "E-atık"], correct: 0 },
  { q: "İlaçları tuvalete dökmek neden yanlıştır?", a: ["Koku yapar", "Su kaynaklarını kirletebilir", "Kutuyu ıslatır", "Hiçbir sakıncası yok"], correct: 1 },
  { q: "E-atıklar için en doğru yöntem hangisi?", a: ["Normal çöpe atmak", "Yakmak", "Toplama noktasına teslim", "Denize atmak"], correct: 2 },
  { q: "Karton kutular geri dönüşüm için nasıl hazırlanabilir?", a: ["Katlanıp hacmi azaltılır", "Islatılır", "Yakılır", "Camla karıştırılır"], correct: 0 },
  { q: "Konserve kutusu genellikle hangi kategoriye girer?", a: ["Plastik", "Metal", "Cam", "İlaç"], correct: 1 },
  { q: "Organik atıklar için en uygun yaklaşım hangisi olabilir?", a: ["Kompost", "Cam kutusu", "Pil kutusu", "E-atık noktası"], correct: 0 },
  { q: "Geri dönüşümün en üst basamağı hangisidir?", a: ["Geri dönüştürmek", "Azaltmak", "Toplamak", "Yakmak"], correct: 1 }
];

// ---------- UI Helpers ----------
const $ = (id) => document.getElementById(id);

function renderCategories() {
  const grid = $("categoryGrid");
  grid.innerHTML = "";
  categories.forEach(cat => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h3>${cat.title}</h3>
      <p><b>Nereye atılır?</b> ${cat.where}</p>
      <span class="badge">${cat.id}</span>
      <button data-cat="${cat.id}">Detayları Gör</button>
    `;
    div.querySelector("button").addEventListener("click", () => openCategory(cat.id));
    grid.appendChild(div);
  });
}

function renderTips() {
  const grid = $("tipsGrid");
  grid.innerHTML = "";
  tips.forEach(t => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<h3>${t.title}</h3><p>${t.text}</p>`;
    grid.appendChild(div);
  });
}

function openCategory(catId) {
  const cat = categories.find(c => c.id === catId);
  if (!cat) return;

  $("modalTitle").textContent = cat.title;
  $("modalBody").innerHTML = `
    <p><b>Nereye atılır?</b> ${cat.where}</p>
    <p><b>Neler atılmaz?</b></p>
    <ul>${cat.dont.map(x => `<li>${x}</li>`).join("")}</ul>
    <p><b>İpuçları</b></p>
    <ul>${cat.tips.map(x => `<li>${x}</li>`).join("")}</ul>
  `;

  $("modalBackdrop").classList.remove("hidden");
  $("modal").classList.remove("hidden");
}

function closeModal() {
  $("modalBackdrop").classList.add("hidden");
  $("modal").classList.add("hidden");
}

function searchWaste() {
  const q = $("searchInput").value.trim().toLowerCase();
  const box = $("searchResult");
  if (!q) {
    box.classList.add("hidden");
    box.textContent = "";
    return;
  }

  // keyword matching
  const match = keywords.find(item => item.k.some(k => q.includes(k)));
  if (!match) {
    box.textContent = `“${q}” için net eşleşme bulunamadı. Kategori kartlarından seçim yapabilirsin.`;
    box.classList.remove("hidden");
    return;
  }

  const suggestedCats = match.suggest
    .map(id => categories.find(c => c.id === id))
    .filter(Boolean);

  box.innerHTML = `
    <b>Öneri:</b> “${q}” için olası kategoriler:
    ${suggestedCats.map(c => `<button class="ghost" style="margin-left:6px" data-open="${c.id}">${c.title}</button>`).join("")}
    <div style="margin-top:6px;color:var(--muted)">Not: Bazı atıklar bölgesel kurallara göre değişebilir.</div>
  `;
  box.classList.remove("hidden");

  box.querySelectorAll("button[data-open]").forEach(btn => {
    btn.addEventListener("click", () => openCategory(btn.getAttribute("data-open")));
  });
}

// ---------- Quiz ----------
let quizIndex = 0;
let score = 0;

function startQuiz() {
  quizIndex = 0;
  score = 0;
  $("quizResult").classList.add("hidden");
  $("quizArea").classList.remove("hidden");
  renderQuestion();
}

function renderQuestion() {
  const area = $("quizArea");
  const item = quiz[quizIndex];

  area.innerHTML = `
    <div class="question">
      <div><b>Soru ${quizIndex + 1}/${quiz.length}:</b> ${item.q}</div>
      <div class="options">
        ${item.a.map((opt, i) => `<button class="optionBtn" data-i="${i}">${opt}</button>`).join("")}
      </div>
    </div>
  `;

  area.querySelectorAll("button[data-i]").forEach(btn => {
    btn.addEventListener("click", () => answer(parseInt(btn.getAttribute("data-i"), 10)));
  });
}

function answer(i) {
  const item = quiz[quizIndex];
  if (i === item.correct) score++;

  quizIndex++;
  if (quizIndex >= quiz.length) finishQuiz();
  else renderQuestion();
}

function finishQuiz() {
  $("quizArea").classList.add("hidden");

  const percent = Math.round((score / quiz.length) * 100);
  const advice =
    percent >= 80 ? "Harika! Bilincin yüksek. Devam!" :
    percent >= 50 ? "İyi gidiyorsun. Detayları gözden geçirerek gelişebilirsin." :
                    "Başlangıç seviyesindesin. Rehber kartlarını incele ve tekrar dene.";

  // save to localStorage
  const history = loadHistory();
  history.unshift({ date: new Date().toLocaleString("tr-TR"), percent, raw: `${score}/${quiz.length}` });
  localStorage.setItem("cleanbin_quiz_history", JSON.stringify(history.slice(0, 10)));

  $("quizResult").innerHTML = `
    <div class="resultBox">
      <h3>Sonuç</h3>
      <p><b>Bilinç Skoru:</b> ${percent}/100 (${score}/${quiz.length})</p>
      <p><b>Öneri:</b> ${advice}</p>
      <button id="retryBtn" class="primary">Tekrar Çöz</button>
    </div>
  `;
  $("quizResult").classList.remove("hidden");

  $("retryBtn").addEventListener("click", startQuiz);
  renderHistory();
}

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem("cleanbin_quiz_history")) || [];
  } catch {
    return [];
  }
}

function renderHistory() {
  const history = loadHistory();
  const area = $("historyArea");

  if (!history.length) {
    area.innerHTML = `<div style="margin-top:10px">Henüz kayıtlı quiz sonucu yok.</div>`;
    return;
  }

  area.innerHTML = `
    <div style="margin-top:10px"><b>Son Quiz Geçmişi (LocalStorage)</b></div>
    <ul>
      ${history.map(h => `<li>${h.date} → <b>${h.percent}/100</b> (${h.raw})</li>`).join("")}
    </ul>
  `;
}

// ---------- Init & Events ----------
renderCategories();
renderTips();
renderHistory();

$("modalCloseBtn").addEventListener("click", closeModal);
$("modalBackdrop").addEventListener("click", closeModal);

$("searchBtn").addEventListener("click", searchWaste);
$("searchInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchWaste();
});

$("startQuizBtn").addEventListener("click", startQuiz);
