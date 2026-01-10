/* =========================
   ENVIRONMENT MODE
   ========================= */
const IS_DEV_MODE = false; // ❗ DEPLOY से पहले false कर देना

/* =========================
   CONFIG – ONLY EDIT
   ========================= */
const birthdayDate = 11; // Day
const birthdayMonth = 0; // Month (0 = Jan)
const birthdayYear = 2026;

// 🎂 SAME DATE FOR AUTH
const BIRTHDAY_DATE = "2026-01-11";

/* =========================
   ANALYTICS HELPERS (GA4)
   ========================= */
function trackEvent(name, params = {}) {
  if (typeof gtag === "function") {
    gtag("event", name, params);
  }
}

/* =========================
   CALENDAR GENERATION
   ========================= */
const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

document.getElementById(
  "monthYear"
).innerText = `${monthNames[birthdayMonth]} ${birthdayYear}`;

const daysContainer = document.getElementById("calendarDays");
const firstDay = new Date(birthdayYear, birthdayMonth, 1).getDay();
const totalDays = new Date(birthdayYear, birthdayMonth + 1, 0).getDate();

for (let i = 0; i < firstDay; i++) {
  daysContainer.innerHTML += `<div class="day"></div>`;
}

for (let d = 1; d <= totalDays; d++) {
  daysContainer.innerHTML +=
    d === birthdayDate
      ? `<div class="day birthday">${d}</div>`
      : `<div class="day">${d}</div>`;
}

/* =========================
   WHATSAPP SHARE
   ========================= */
function shareWhatsApp() {
  const text = "🎉 Happy Birthday POCHA💦! 🎂🎈\nCheck this out 💖";
  const url = window.location.href;

  trackEvent("whatsapp_share", { method: "whatsapp" });

  window.open(
    `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`,
    "_blank"
  );
}

/* =========================
   PHOTO SLIDESHOW (AUTO)
   ========================= */
const photoContainer = document.querySelector(".photos");

if (photoContainer) {
  setInterval(() => {
    photoContainer.scrollBy({
      left: photoContainer.clientWidth * 0.85,
      behavior: "smooth",
    });

    if (
      photoContainer.scrollLeft + photoContainer.clientWidth >=
      photoContainer.scrollWidth
    ) {
      photoContainer.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, 2500);
}

/* =========================
   MICRO PARALLAX
   ========================= */
document.addEventListener("mousemove", (e) => {
  const layer = document.querySelector(".parallax-layer");
  if (!layer) return;

  const x = (e.clientX / window.innerWidth - 0.5) * 6;
  const y = (e.clientY / window.innerHeight - 0.5) * 6;

  layer.style.transform = `translate(${x}px, ${y}px)`;
});

/* =========================
   MUSIC AUTO-START
   ========================= */
const music = document.getElementById("bgMusic");

function startMusicOnce() {
  music.play().catch(() => {});
  trackEvent("music_started");

  document.removeEventListener("click", startMusicOnce);
  document.removeEventListener("touchstart", startMusicOnce);
  document.removeEventListener("scroll", startMusicOnce);
}

document.addEventListener("click", startMusicOnce);
document.addEventListener("touchstart", startMusicOnce);
document.addEventListener("scroll", startMusicOnce);

function toggleMusic() {
  if (music.paused) {
    music.play();
    trackEvent("music_started");
  } else {
    music.pause();
  }
}

/* =========================
   MOMENTPASS AUTH SYSTEM
   ========================= */
const AUTH_ID = "ARNAB";
const AUTH_PASS = "11/01";

const MAX_LOGIN_ATTEMPTS = 6;
const MAX_DEVICES = 6;

const today = new Date().toLocaleDateString("en-CA");

let data = JSON.parse(localStorage.getItem("momentpass")) || {
  attempts: 0,
  devices: [],
  sessionStart: null,
  locked: false,
};

const deviceId = navigator.userAgent;

/* =========================
   LOGIN FUNCTION
   ========================= */
function login() {
  const u = document.getElementById("username").value.trim();
  const p = document.getElementById("password").value.trim();
  const err = document.getElementById("loginError");

  // ❌ Not birthday
  if (today !== BIRTHDAY_DATE) {
    err.innerText = "Session ended. Please log in again 🔐";
    trackEvent("access_expired", { reason: "not_birthday" });
    return;
  }

  // ❌ Locked
  if (data.locked) {
    err.innerText = "Access expired ❌";
    trackEvent("access_expired", { reason: "locked" });
    return;
  }

  // ❌ Wrong credentials
  if (u !== AUTH_ID || p !== AUTH_PASS) {
    data.attempts++;
    err.innerText = "Wrong credentials ❌";
    localStorage.setItem("momentpass", JSON.stringify(data));
    trackEvent("wrong_credentials");
    return;
  }

  // ❌ Device limit
  if (!data.devices.includes(deviceId)) {
    if (data.devices.length >= MAX_DEVICES) {
      err.innerText = "Device limit reached ❌";
      trackEvent("device_limit_reached");
      return;
    }
    data.devices.push(deviceId);
  }

  // ✅ SUCCESS
  data.sessionStart = Date.now();
  data.locked = false;
  localStorage.setItem("momentpass", JSON.stringify(data));

  document.getElementById("loginOverlay").style.display = "none";

  trackEvent("login_success");
}

/* =========================
   AUTO LOGIN (SESSION RESTORE)
   ========================= */
if (data.sessionStart && !data.locked) {
  document.getElementById("loginOverlay").style.display = "none";
}

/* =========================
   LOGOUT
   ========================= */
function logout() {
  // Only end session, DO NOT permanently lock
  data.sessionStart = null;
  data.locked = false;

  localStorage.setItem("momentpass", JSON.stringify(data));
  location.reload();
}

/* ======================
   LIVE CRACKER BLAST
   ====================== */
const crackerLayer = document.querySelector(".cracker-layer");

function launchCracker() {
  if (!crackerLayer) return;

  trackEvent("cracker_blast");

  for (let i = 0; i < 3; i++) {
    const c = document.createElement("span");
    c.className = "cracker";
    c.style.left = Math.random() * 100 + "vw";
    c.style.top = Math.random() * 60 + "vh";
    c.style.background = `hsl(${Math.random() * 360}, 90%, 65%)`;
    crackerLayer.appendChild(c);
    setTimeout(() => c.remove(), 3000);
  }
}

/* =========================
   ADMIN ONE-CLICK BYPASS (DEV)
   ========================= */
if (IS_DEV_MODE) {
  document.addEventListener("keydown", (e) => {
    const isMac = navigator.platform.toUpperCase().includes("MAC");
    if (
      (isMac && e.metaKey && e.shiftKey && e.key.toLowerCase() === "m") ||
      (!isMac && e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "m")
    ) {
      e.preventDefault();
      adminBypass();
    }
  });
}

function adminBypass() {
  if (!IS_DEV_MODE) return;

  const adminData = {
    attempts: 0,
    devices: ["ADMIN_DEVICE"],
    sessionStart: Date.now(),
    locked: false,
    admin: true,
  };

  localStorage.setItem("momentpass", JSON.stringify(adminData));

  const overlay = document.getElementById("loginOverlay");
  if (overlay) overlay.style.display = "none";

  if (music && music.paused) music.play();
  console.log("🟢 DEV ADMIN BYPASS ACTIVE");
}
