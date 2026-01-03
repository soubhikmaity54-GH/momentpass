/* =========================
   ENVIRONMENT MODE
   ========================= */
const IS_DEV_MODE = false; // ❗ DEPLOY से पहले 반드시 false
/* =========================
   CONFIG – ONLY EDIT THIS
   ========================= */
const birthdayDate = 9; // Birthday day
const birthdayMonth = 6; // July (0 = Jan)
const birthdayYear = 2026;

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

// Empty slots
for (let i = 0; i < firstDay; i++) {
  daysContainer.innerHTML += `<div class="day"></div>`;
}

// Days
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
  const text = "🎉 Happy Birthday Soubhik! 🎂🎈\nCheck this out 💖";
  const url = window.location.href;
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
   MICRO PARALLAX (FIXED)
   ========================= */
document.addEventListener("mousemove", (e) => {
  const layer = document.querySelector(".parallax-layer");
  if (!layer) return;

  const x = (e.clientX / window.innerWidth - 0.5) * 6;
  const y = (e.clientY / window.innerHeight - 0.5) * 6;

  layer.style.transform = `translate(${x}px, ${y}px)`;
});
/* =========================
   MUSIC AUTO-START (FINAL FIX)
   ========================= */

const music = document.getElementById("bgMusic");

// Start music on ANY first interaction
function startMusicOnce() {
  music.play().catch(() => {
    // silently fail (browser safety)
  });

  document.removeEventListener("click", startMusicOnce);
  document.removeEventListener("touchstart", startMusicOnce);
  document.removeEventListener("scroll", startMusicOnce);
}

// Multiple interaction listeners = instant feel
document.addEventListener("click", startMusicOnce);
document.addEventListener("touchstart", startMusicOnce);
document.addEventListener("scroll", startMusicOnce);

/* Toggle button */
function toggleMusic() {
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}
/* =========================
   MOMENTPASS AUTH SYSTEM (FIXED)
   ========================= */

// 🔐 SET BY YOU (ONLY ONCE)
const AUTH_ID = "soubhik";
const AUTH_PASS = "123";

// 🎂 Birthday date (YYYY-MM-DD)
const BIRTHDAY_DATE = "2026-01-03";

// ⏱ Rules
const MAX_LOGIN_ATTEMPTS = 1;
const MAX_DEVICES = 1;
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

// Helpers
const today = new Date().toLocaleDateString("en-CA");

// Storage
let data = JSON.parse(localStorage.getItem("momentpass")) || {
  attempts: 0,
  devices: [],
  sessionStart: null,
  locked: false,
};

// Device fingerprint (basic)
const deviceId = navigator.userAgent;

/* =========================
   AUTO LOGOUT AFTER 24H
   ========================= */
if (data.sessionStart && Date.now() - data.sessionStart > SESSION_DURATION) {
  data.sessionStart = null;
  data.locked = true;
  localStorage.setItem("momentpass", JSON.stringify(data));
}

/* =========================
   LOGIN FUNCTION (FINAL)
   ========================= */
function login() {
  const u = document.getElementById("username").value.trim();
  const p = document.getElementById("password").value.trim();
  const err = document.getElementById("loginError");

  // ❌ Not birthday → block
  if (today !== BIRTHDAY_DATE) {
    err.innerText = "Session ended. Please log in again 🔐";
    return;
  }

  // ❌ Locked
  if (data.locked) {
    err.innerText = "Access expired ❌";
    return;
  }

  // ❌ Wrong credentials
  if (u !== AUTH_ID || p !== AUTH_PASS) {
    data.attempts++;
    err.innerText = "Wrong credentials ❌";
    localStorage.setItem("momentpass", JSON.stringify(data));
    return;
  }

  // ✅ Device check
  if (!data.devices.includes(deviceId)) {
    if (data.devices.length >= MAX_DEVICES) {
      err.innerText = "Device limit reached ❌";
      return;
    }
    data.devices.push(deviceId);
  }

  // ✅ SUCCESS LOGIN
  data.sessionStart = Date.now();
  data.locked = false;

  localStorage.setItem("momentpass", JSON.stringify(data));

  document.getElementById("loginOverlay").style.display = "none";
}

/* =========================
   AUTO LOGIN (SESSION RESTORE)
   ========================= */
if (data.sessionStart && !data.locked) {
  document.getElementById("loginOverlay").style.display = "none";
}

/* =========================
   LOGOUT (SAFE)
   ========================= */
function logout() {
  data.locked = true;
  localStorage.setItem("momentpass", JSON.stringify(data));

  const countdownEl = document.getElementById("countdown");
  if (countdownEl) countdownEl.innerText = "";

  location.reload();
}
/* =========================
   ADMIN RESET (SECRET)
   ========================= */

const ADMIN_KEY = "reset-2026"; // tumhara secret

function adminReset() {
  if (!IS_DEV_MODE) {
    alert("Action disabled ❌");
    return;
  }

  const key = prompt("Enter admin reset key:");

  if (key === ADMIN_KEY) {
    localStorage.removeItem("momentpass");
    alert("Access reset successful ✅");
    location.reload();
  } else {
    alert("Invalid admin key ❌");
  }
}
/* =========================
   ACCESS COUNTDOWN
   ========================= */

const countdownEl = document.getElementById("countdown");

function updateCountdown() {
  if (!data.sessionStart || !countdownEl) return;

  const left = SESSION_DURATION - (Date.now() - data.sessionStart);

  if (left <= 0) {
    countdownEl.innerText = "Access expired ⛔";
    return;
  }

  const h = Math.floor(left / 3600000);
  const m = Math.floor((left % 3600000) / 60000);

  countdownEl.innerText = `Access ends in ${h}h ${m}m`;
}

/* 🔹 RUN ONCE IMMEDIATELY */
updateCountdown();

/* 🔹 THEN UPDATE CONTINUOUSLY */
setInterval(updateCountdown, 1000);
/* =========================
   MANUAL LOGOUT BUTTON
   ========================= */
function logout() {
  data.sessionStart = null;
  data.locked = false;
  localStorage.setItem("momentpass", JSON.stringify(data));
  location.reload();
}
/* ======================
   LIVE CRACKER BLAST (SAFE)
   ====================== */

const crackerLayer = document.querySelector(".cracker-layer");

function launchCracker() {
  if (!crackerLayer) return;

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

/* 🔥 Trigger crackers few times */
setTimeout(launchCracker, 1200);
setTimeout(launchCracker, 3200);
setTimeout(launchCracker, 5200);
/* =========================
   ADMIN ONE-CLICK BYPASS (DEV ONLY)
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

  const music = document.getElementById("bgMusic");
  if (music && music.paused) music.play();

  console.log("🟢 DEV ADMIN BYPASS ACTIVE");
}
