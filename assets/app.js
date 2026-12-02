document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".demo-card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const match = target === "all" || card.dataset.category === target;
        card.classList.toggle("hidden", !match);
        if (!match) {
          const v = card.querySelector("video");
          if (v && !v.paused) v.pause();
        }
      });
    });
  });

  // Pause other videos when one starts playing
  const videos = document.querySelectorAll(".demo-card video");
  videos.forEach((v) => {
    v.addEventListener("play", () => {
      videos.forEach((other) => {
        if (other !== v && !other.paused) other.pause();
      });
    });
  });
});
