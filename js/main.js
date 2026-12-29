document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  // Fallback elegan bila file foto di folder image/ belum dipasang
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "true";
      img.style.background =
        "linear-gradient(135deg, rgba(88, 28, 135, 0.65), rgba(190, 24, 93, 0.65))";
      img.style.objectFit = "none";
    });
  });

  // 1. Halaman Amplop (index.html)
  if (page === "envelope") {
    const link = document.querySelector(".envelope-link");
    const envelope = document.querySelector(".envelope");
    let navigating = false;

    link?.addEventListener("click", (e) => {
      if (navigating) return;
      e.preventDefault();
      navigating = true;

      const target = link.getAttribute("href");
      envelope?.classList.add("opening");

      setTimeout(() => {
        if (target) window.location.href = target;
      }, 900);
    });
  }

  // 2. Halaman Moment / Timer (pages/clock.html)
  if (page === "clock") {
    const startStr = document.body.dataset.startDate || "2024-08-28T00:00:00";
    const parsedTime = Date.parse(startStr);
    const startTime = Number.isNaN(parsedTime) ? Date.now() : parsedTime;

    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    const updateTimer = () => {
      const diff = Math.max(0, Date.now() - startTime);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
      if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
      if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");
    };

    updateTimer();
    setInterval(updateTimer, 1000);
  }

  // Helper toggle audio untuk halaman Music & Gift
  const setupAudioToggle = (btnId, audioId, playLabel, pauseLabel, onTextUpdate) => {
    const btn = document.getElementById(btnId);
    const audio = document.getElementById(audioId);
    if (!btn || !audio) return;

    btn.addEventListener("click", async () => {
      if (audio.paused) {
        try {
          await audio.play();
          onTextUpdate(pauseLabel);
        } catch {
          onTextUpdate("Taruh lagu.mp3 di folder image/");
        }
      } else {
        audio.pause();
        onTextUpdate(playLabel);
      }
    });
  };

  // 3. Halaman Playlist (pages/music.html)
  if (page === "music") {
    const btn = document.getElementById("musicPlayBtn");
    setupAudioToggle("musicPlayBtn", "localSong", "▶ Play Lagu Lokal", "❚❚ Pause Lagu Lokal", (txt) => {
      if (btn) btn.textContent = txt;
    });
  }

  // 4. Halaman Gift (pages/gift.html)
  if (page === "gift") {
    const label = document.getElementById("giftAudioText");
    setupAudioToggle("giftAudioBtn", "giftAudio", "Play Musik", "Pause Musik", (txt) => {
      if (label) label.textContent = txt;
    });
  }
});