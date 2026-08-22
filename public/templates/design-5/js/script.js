"use strict";

/* ═══════════════════════════════════════════════════════
   CHRISTIAN ELEGANCE — TEMPLATE INTERACTIVE CONTROLLER
   - Envelope Opening & Dissolve
   - Falling Petals Particle Physics
   - Live Countdown Timer
   - Music Player Controller
   - Photo Gallery Lightbox
   - RSVP Form Handler
   - Dynamic Content Customization Hook
   ═══════════════════════════════════════════════════════ */

let isAudioPlaying = false;
let guestCount = 1;

// 1. Envelope Open Handler
function openEnvelope() {
  const envelope = document.getElementById("ce-envelope");
  if (envelope) {
    envelope.classList.add("ce-hidden");
    document.body.classList.remove("ce-locked");
    setTimeout(() => {
      envelope.style.display = "none";
    }, 800);
  }
  
  // Start music on gesture unlock
  startMusic();
}

// 2. Music Player
function startMusic() {
  const audio = document.getElementById("bg-audio");
  const toggle = document.getElementById("music-toggle");
  const statusText = document.getElementById("music-status-text");
  if (!audio) return;

  audio.volume = 0.5;
  audio.play().then(() => {
    isAudioPlaying = true;
    if (toggle) toggle.classList.add("ce-music-playing");
    if (statusText) statusText.textContent = "Sound Off";
  }).catch(() => {
    // Autoplay blocked without interaction
  });
}

function toggleMusic() {
  const audio = document.getElementById("bg-audio");
  const toggle = document.getElementById("music-toggle");
  const statusText = document.getElementById("music-status-text");
  if (!audio) return;

  if (audio.paused) {
    audio.play().then(() => {
      isAudioPlaying = true;
      if (toggle) toggle.classList.add("ce-music-playing");
      if (statusText) statusText.textContent = "Sound Off";
    });
  } else {
    audio.pause();
    isAudioPlaying = false;
    if (toggle) toggle.classList.remove("ce-music-playing");
    if (statusText) statusText.textContent = "Sound On";
  }
}

// 3. Falling Petals Physics on Canvas
(function initPetals() {
  const canvas = document.getElementById("ce-petals-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const petalImg = new Image();
  petalImg.src = "/templates/design-5/assets/christian-elegance/scatter-petal-1.png";

  const PETAL_COUNT = 24;
  const petals = [];

  for (let i = 0; i < PETAL_COUNT; i++) {
    petals.push({
      x: Math.random() * width,
      y: Math.random() * height - height,
      size: 16 + Math.random() * 20,
      speedY: 0.8 + Math.random() * 1.5,
      speedX: -0.5 + Math.random() * 1,
      angle: Math.random() * Math.PI * 2,
      angleSpeed: 0.01 + Math.random() * 0.02,
      opacity: 0.35 + Math.random() * 0.45
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    petals.forEach(p => {
      p.y += p.speedY;
      p.x += Math.sin(p.angle) * 0.8 + p.speedX;
      p.angle += p.angleSpeed;

      if (p.y > height + 50) {
        p.y = -50;
        p.x = Math.random() * width;
      }
      if (p.x > width + 50) p.x = -50;
      if (p.x < -50) p.x = width + 50;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.opacity;

      if (petalImg.complete && petalImg.naturalWidth > 0) {
        ctx.drawImage(petalImg, -p.size / 2, -p.size / 2, p.size, p.size);
      } else {
        // Fallback soft petal ellipse
        ctx.fillStyle = "#e09aaa";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size / 2, p.size / 3, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    requestAnimationFrame(render);
  }

  petalImg.onload = render;
  // If cached
  if (petalImg.complete) render();
})();

// 4. Live Countdown Timer
function updateCountdown() {
  const targetDateStr = (window.DESIGN_5_TEXT_SECTIONS && window.DESIGN_5_TEXT_SECTIONS.couple && window.DESIGN_5_TEXT_SECTIONS.couple.weddingDate) || "2026-10-24T10:30:00";
  const targetTime = new Date(targetDateStr).getTime();
  const now = new Date().getTime();
  const diff = targetTime - now;

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minsEl = document.getElementById("minutes");
  const secsEl = document.getElementById("seconds");

  if (diff <= 0) {
    if (daysEl) daysEl.textContent = "00";
    if (hoursEl) hoursEl.textContent = "00";
    if (minsEl) minsEl.textContent = "00";
    if (secsEl) secsEl.textContent = "00";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);

  if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
  if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
  if (minsEl) minsEl.textContent = String(mins).padStart(2, "0");
  if (secsEl) secsEl.textContent = String(secs).padStart(2, "0");
}
setInterval(updateCountdown, 1000);
updateCountdown();

// 5. Lightbox Modal
function openLightbox(src) {
  const modal = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  if (modal && img) {
    img.src = src;
    modal.classList.add("ce-active");
  }
}

function closeLightbox() {
  const modal = document.getElementById("lightbox");
  if (modal) {
    modal.classList.remove("ce-active");
  }
}

// 6. RSVP Interactions
function changeGuestCount(delta) {
  guestCount = Math.max(1, Math.min(10, guestCount + delta));
  const el = document.getElementById("guest-count");
  if (el) el.textContent = String(guestCount);
}

function handleRsvpSubmit(e) {
  e.preventDefault();
  const name = document.getElementById("guest-name").value.trim();
  const status = document.getElementById("rsvp-status").value;
  const message = document.getElementById("guest-message").value.trim();
  const feedback = document.getElementById("rsvp-feedback");

  if (!name) return;

  if (feedback) {
    feedback.className = "ce-rsvp-feedback ce-success";
    feedback.innerHTML = "<strong>Thank you, " + name + "!</strong> Your RSVP response has been received with joy.";
  }

  // If WhatsApp redirection is configured in text-sections
  const rsvpConfig = window.DESIGN_5_TEXT_SECTIONS && window.DESIGN_5_TEXT_SECTIONS.rsvp;
  if (rsvpConfig && rsvpConfig.phone && rsvpConfig.phone.length > 5) {
    const text = encodeURIComponent("Hi! RSVP from " + name + " (" + status + ", " + guestCount + " guests). " + message);
    const waUrl = "https://wa.me/" + rsvpConfig.phone + "?text=" + text;
    window.open(waUrl, "_blank");
  }
}

// 7. Apply Dynamic Content
function applyCustomContent() {
  const textConfig = window.DESIGN_5_TEXT_SECTIONS;
  if (!textConfig) return;

  const couple = textConfig.couple || {};
  if (couple.groom) document.querySelectorAll(".groom-name").forEach(el => el.textContent = couple.groom);
  if (couple.bride) document.querySelectorAll(".bride-name").forEach(el => el.textContent = couple.bride);
  if (couple.groomFather) document.querySelectorAll(".groom-father").forEach(el => el.textContent = couple.groomFather);
  if (couple.groomMother) document.querySelectorAll(".groom-mother").forEach(el => el.textContent = couple.groomMother);
  if (couple.brideFather) document.querySelectorAll(".bride-father").forEach(el => el.textContent = couple.brideFather);
  if (couple.brideMother) document.querySelectorAll(".bride-mother").forEach(el => el.textContent = couple.brideMother);
  if (couple.formattedDate) document.querySelectorAll(".wedding-formatted-date").forEach(el => el.textContent = couple.formattedDate);
  if (couple.verse) document.querySelectorAll(".wedding-verse").forEach(el => el.textContent = couple.verse);
  if (couple.verseRef) document.querySelectorAll(".wedding-verse-ref").forEach(el => el.textContent = couple.verseRef);
  if (couple.closingVerse) document.querySelectorAll(".wedding-closing-verse").forEach(el => el.textContent = couple.closingVerse);

  // Apply custom find and replace
  if (Array.isArray(textConfig.replacements)) {
    textConfig.replacements.forEach(rep => {
      if (!rep.find) return;
      document.body.innerHTML = document.body.innerHTML.split(rep.find).join(rep.replace || "");
    });
  }
}

document.addEventListener("DOMContentLoaded", applyCustomContent);
