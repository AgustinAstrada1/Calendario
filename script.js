/* =========================================================
   24 DÍAS PARA VOS — configuración y lógica
   Personalizá textos, imágenes y fechas en este archivo.
   ========================================================= */

const CONFIG = {
  girlfriendName: "Titi",
  year: 2026,
  // 0 = diciembre. El calendario se habilita del 1 al 24.
  month: 11,
  musicPath: "assets/music/navidad.mp3",
  surprises: [
    { title: "La Bienvenida", type: "letter", icon: "💌", text: "El otro dia en el shopping me di cuenta que te haria ilusion tener un calendario de adviento, asi que aca esta el tuyo personalizado. Espero que este diciembre para vos este lleno de alegrias y risas, que hoy 1 de diciembre rindas bien y le ganes a las trolas de provin. Te amo muchoo." },
    { title: "Lo que inicio todo", type: "photo", icon: "📸", text: "Hay cosas que me las voy a acordar siempre y esta foto es una de ellas.", image: "assets/fotos/Foto2.jpeg" },
    { title: "Tres razones por las que te amo (de muchísimas)", type: "list", icon: "♡", text: "Tu sonrisa, tu forma de hacer especiales los días comunes y la tranquilidad que siento cuando estoy con vos." },
    { title: "Un acertijo, es facil", type: "riddle", icon: "🔎", text: "No se puede envolver, pero es el mejor regalo. No se compra, pero vale muchísimo. ¿Qué es?", answer: "El amor" },
    { title: "Un vale por una cita", type: "coupon", icon: "🎟️", text: "Este vale lo podes canjear por una cita juntos. Vos elegís el día y yo armo un plan. ❤️" },
    { title: "Un pequeño recuerdito", type: "photo", icon: "🌟", text: "Nuestra primer foto", image: "assets/fotos/Foto1.jpeg" },
    { title: "Una pruebita", type: "quiz", icon: "🧩", text: "Que deporte de estos tres nunca hice?", options: ["Judo", "Taekwando", "Futbol"], answer: 0 },
    { title: "Un mensajito para vos", type: "letter", icon: "✉️", text: "A veces no encuentro las palabras exactas para decirte lo importante que sos para mí. Pero quiero que sepas que me hacés muy feliz y que valoro cada momento que estooy con vos. Te amo" },
    { title: "Nuestra mejor merienda ❤️", type: "photo", icon: "☕", text: "De todas las meriendas que tuvimos, para mi esta fue la mejor lejos, espero tener muchas meriendas mas con el amor de mi vida. Te amo mucho", image: "assets/fotos/Foto6.jpeg" },
    { title: "Planes que quiero compartir", type: "list", icon: "✨", text: "Dormir una noche con vos · Viajar juntitos · Cocinar sushi juntos · Que me vayas a ver jugar al rugby · Poder seguir haciendo muchos recuerdos juntos." },
    { title: "Un mensaje para vos", type: "letter", icon: "💗", text: "Si pudiera pedir un deseo, sería que de verdad seas feliz como lo soy yo cuando estoy con vos. Gracias por ser parte de mi vida. Te amo" },
    { title: "Un videíto especial", type: "video", icon: "🎬", text: "Aca vas a ver un video muy importante para mi jajajas.", video: "assets/videos/Video1.mp4" },
    { title: "Un desafío divertido", type: "challenge", icon: "🎯", text: "Tu desafio es que a lo largo de todo el dia le hagas un chiste como los que hace tu hermano a alguien de tu flia y mandarme el video. Te da? jajasja" },
    { title: "Album de nosotros", type: "gallery", icon: "🖼️", text: "Un lugar para unos recuerditos.", images: ["assets/fotos/Foto3.jpeg", "assets/fotos/Foto4.jpeg"] },
    { title: "Una pregunta importante", type: "quiz", icon: "❄️", text: "ME AMAS?", options: ["Chi y mucho.", "NO.", "TE ODIO."], answer: 0 },
    { title: "Vale por una noche de pelis", type: "coupon", icon: "🍿", text: "Canjeable por una noche de pelis romanticas de navidad y algo rico para comer. Te amo" },
    { title: "Una cancion especial", type: "music", icon: "🎵", audio: "assets/music/Musica1.mp3", text: "Esta cancion me gusta porque es lo que sos" },
    { title: "Lo que significás para mí", type: "letter", icon: "❤️", text: "Sos una persona muy especial para mí. Me encanta compartir mi vida con vos, aprender juntos y pensar en todos los momentos lindos que todavía nos esperan." },
    { title: "Adiviná el recuerdo", type: "riddle", icon: "💭", text: "Es un momento que vivimos juntos, que me gusta recordar y que tiene un lugar muy especial en mi corazón. ¿Qué recuerdo ess? Mandame que recuerdo pensas que es" , answer: "Heroica" },
    { title: "Diez cosas que me encantan", type: "list", icon: "🌹", text: "Tu sonrisa · Tu mirada · Tu risa · Tu forma de ser · Tu compañía · Tus abrazos · Tu ternura · Tu humor · Tu manera de querer · Ser vos." },
    { title: "La foto que me da mas ternura", type: "photo", icon: "✨", text: "Esta foto realmente me hace explotar el corazon de ternura. Te amo", image: "assets/fotos/Foto7.jpeg" },
    { title: "Un vale muy especial", type: "coupon", icon: "🎁", text: "Vale por lo que quieras, es universal, podes canjearlo realmente por lo que quieras (uso valido una sola vez)" },
    { title: "Mañana es Navidad", type: "letter", icon: "🌙", text: "Llegamos casi al finaL. Espero realmente que lo hayas disfrutado y que nunca en tu vida te olvides de esto. Guardé una última sorpresa para mañana… ❤️" },
    { title: "Feliz Navidad, Titi", type: "final", icon: "🎄", text: "Feliz navidad amor, mi primera navidad con novia jajsaja y muy feliz de que seas vos, espero que estes rodeada de tus seres queridos y estes muy feliz porque mereces estarlo realmente. Para mi conocerte fue lo mejor que me pudo haber pasado y la verdad estoy muy enamorado de vos, no quiero ser repetitivo pero no tengo palabras para explicar lo que siento por vos, se me estan cayendo un par de lagrimas mientras escribo esto asi que lo dejo aca, te amo mucho y voy a elegirte siempre, espero que lo nuestro nunca termine. Gracias por cada momento y por ser vos. Te amo con todo mi corazón. ❤️", image: "assets/fotos/Foto5.jpeg" }
  ]
};

const $ = (selector) => document.querySelector(selector);
const welcomeScreen = $("#welcomeScreen");
const calendarScreen = $("#calendarScreen");
const grid = $("#calendarGrid");
const modalBackdrop = $("#modalBackdrop");
const music = $("#backgroundMusic");
let currentDay = null;
let soundEnabled = true;
let musicEnabled = false;
let discovered = new Set(JSON.parse(localStorage.getItem("adviento-discovered") || "[]"));

function localToday() {
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth(),
    day: now.getDate()
  };
}
function unlockedThrough() {
  const today = localToday();
  if (today.year < CONFIG.year || (today.year === CONFIG.year && today.month < CONFIG.month)) return 0;
  if (today.year > CONFIG.year || (today.year === CONFIG.year && today.month > CONFIG.month)) return 24;
  return Math.max(0, Math.min(24, today.day));
}
function createSnow() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = $("#snowLayer");
  for (let i = 0; i < 34; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = Math.random() > .5 ? "•" : "✧";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.animationDuration = (9 + Math.random() * 15) + "s";
    flake.style.animationDelay = (-Math.random() * 20) + "s";
    flake.style.setProperty("--drift", (Math.random() * 100 - 50) + "px");
    flake.style.opacity = .25 + Math.random() * .65;
    flake.style.fontSize = (5 + Math.random() * 8) + "px";
    layer.appendChild(flake);
  }
}
function renderCalendar() {
  const unlocked = unlockedThrough();
  grid.innerHTML = "";
  for (let day = 1; day <= 24; day++) {
    const available = day <= unlocked;
    const button = document.createElement("button");
    button.className = "day-card" + (!available ? " locked" : "") +
      (day === unlocked && unlocked > 0 && !discovered.has(day) ? " today" : "") +
      (discovered.has(day) ? " opened" : "");
    button.disabled = !available;
    button.setAttribute("aria-label", available ? `Abrir regalo del día ${day}` : `Día ${day}, bloqueado`);
    button.innerHTML = `<span class="day-symbol">${available ? (discovered.has(day) ? "♡" : "✧") : "🔒"}</span>
      <span class="day-number">${String(day).padStart(2, "0")}</span>
      <span class="day-label">${available ? (discovered.has(day) ? "Descubierto" : "Abrir regalo") : "Próximamente"}</span>`;
    if (available) button.addEventListener("click", () => openSurprise(day));
    grid.appendChild(button);
  }
  const count = discovered.size;
  $("#progressCount").textContent = `${count} / 24`;
  $("#progressFill").style.width = `${count / 24 * 100}%`;
  $("#progressLabel").textContent = count === 24 ? "¡Descubriste todas las sorpresas!" : "Sorpresas descubiertas";
}
function showScreen(screen) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function safeImage(path, alt) {
  return `<img src="${path}" alt="${alt}" onerror="this.outerHTML='<div class=&quot;placeholder&quot;>📷<br>Agregá tu foto en ${path}</div>'">`;
}
function renderContent(item, day) {
  const text = item.text || "";
  switch (item.type) {
    case "photo": return `<p>${text}</p>${safeImage(item.image, "Un recuerdo especial")}`;
    case "gallery": return `<p>${text}</p>${(item.images || []).map((p, i) => safeImage(p, `Recuerdo ${i+1}`)).join("")}`;
    case "video": return `<p>${text}</p><video controls playsinline src="${item.video}" onerror="this.outerHTML='<div class=&quot;placeholder&quot;>🎬<br>Agregá tu video en ${item.video}</div>'"></video>`;
    case "music": return ` <p>${text}</p> <audio id="dayAudio" controls preload="metadata" playsinline style="width:100%; margin-top:16px;"><source src="${item.audio}" type="audio/mpeg"> Tu navegador no puede reproducir este audio. </audio> `;
    case "list": return `<p class="letter">${text}</p>`;
    case "coupon": return `<div class="placeholder">🎟️<br><strong>VALE ESPECIAL</strong><br>${text}</div>`;
    case "riddle": return `<p>${text}</p><input type="text" id="answerInput" placeholder="Escribí tu respuesta..." autocomplete="off"><button class="primary-button" id="checkAnswer">Comprobar</button><p class="game-feedback" id="gameFeedback"></p>`;
    case "quiz": return `<p>${text}</p><div class="choice-list">${(item.options || []).map((o, i) => `<button class="choice-button" data-choice="${i}">${o}</button>`).join("")}</div><p class="game-feedback" id="gameFeedback"></p>`;
    case "memory": return `<p>${text}</p><div class="choice-list" id="memoryGame">${["♡","✦","♡","✦"].sort(() => Math.random()-.5).map((v,i)=>`<button class="choice-button memory-card" data-symbol="${v}" data-index="${i}">?</button>`).join("")}</div><p class="game-feedback" id="gameFeedback">Encontrá las dos cartas con el mismo símbolo.</p>`;
    case "challenge": return `<div class="placeholder">🎯<br>${text}</div><p>Cumpli el desafio!!!!!</p>`;
    case "magic": return `<div class="placeholder">✨ ♥ ✧ ♥ ✨</div><p class="letter">${text}</p>`;
    case "final": return `<div class="final-sparkles">✧ ✦ ✧</div><p class="letter">${text}</p>${item.image ? safeImage(item.image, "Regalo final") : ""}<div class="final-sparkles">♡ ✧ ♡</div>`;
    default: return `<p class="letter">${text}</p>`;
  }
}
function openSurprise(day) {
  if (day > unlockedThrough()) return;
  const item = CONFIG.surprises[day - 1];
  if (!item) return;
  currentDay = day;
  $("#modalDay").textContent = `DÍA ${String(day).padStart(2, "0")} · DICIEMBRE`;
  $("#modalDecoration").textContent = item.icon || "✦";
  $("#modalTitle").textContent = item.title;
  // Si se abre una canción especial, pausar la música de fondo.
  if (item.type === "music") {
    music.pause();
  }
  $("#modalContent").innerHTML = renderContent(item, day);
  modalBackdrop.classList.add("visible");
  modalBackdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  discovered.add(day);
  localStorage.setItem("adviento-discovered", JSON.stringify([...discovered]));
  renderCalendar();
  wireGame(item);
}
function wireGame(item) {
  const check = $("#checkAnswer");
  if (check) check.addEventListener("click", () => {
    const answer = ($("#answerInput").value || "").trim().toLowerCase();
    const expected = (item.answer || "").toLowerCase();
    $("#gameFeedback").textContent = answer && (answer.includes(expected) || expected.includes(answer)) ? "¡Muy bien! ❤️" : "¡Casi! Probá otra vez o pedime una pista. ❤️";
  });
  document.querySelectorAll("[data-choice]").forEach(btn => btn.addEventListener("click", () => {
    const correct = Number(btn.dataset.choice) === item.answer;
    $("#gameFeedback").textContent = correct ? "¡Respuesta correcta! ❤️" : "Error, me odias.";
  }));
  const cards = [...document.querySelectorAll(".memory-card")];
  let selected = [];
  cards.forEach(card => card.addEventListener("click", () => {
    if (card.disabled) return;
    card.textContent = card.dataset.symbol;
    card.disabled = true;
    selected.push(card);
    if (selected.length === 2) {
      const match = selected[0].dataset.symbol === selected[1].dataset.symbol;
      $("#gameFeedback").textContent = match ? "¡Encontraste una pareja! ❤️" : "¡Buen intento! Volvé a probar.";
      if (!match) setTimeout(() => selected.forEach(c => { c.textContent = "?"; c.disabled = false; }), 850);
      selected = [];
    }
  }));
}
function closeModal() {
  const dayAudio = $("#dayAudio");

  if (dayAudio) {
    dayAudio.pause();
    dayAudio.currentTime = 0;
  }

  modalBackdrop.classList.remove("visible");
  modalBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  currentDay = null;

  // Si la música de fondo estaba activada, reanudarla.
  if (musicEnabled) {
    music.play().catch(() => {});
  }
}
$("#startButton").addEventListener("click", () => { showScreen(calendarScreen); renderCalendar(); });
$("#closeModal").addEventListener("click", closeModal);
$("#backToCalendar").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", e => { if (e.target === modalBackdrop) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
$("#musicButton").addEventListener("click", async () => {
  if (!musicEnabled) {
    try { await music.play(); musicEnabled = true; $("#musicButton").classList.add("active"); }
    catch { $("#musicButton").title = "Agregá assets/music/navidad.mp3 para activar música"; }
  } else { music.pause(); musicEnabled = false; $("#musicButton").classList.remove("active"); }
});
$("#soundButton").addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  $("#soundButton").classList.toggle("active", !soundEnabled);
  $("#soundButton").title = soundEnabled ? "Sonidos activados" : "Sonidos desactivados";
});
createSnow();
renderCalendar();

// Para probar días futuros durante el desarrollo, podés cambiar temporalmente
// CONFIG.year / CONFIG.month o la fecha de tu dispositivo. No dejar cambios de prueba publicados.
