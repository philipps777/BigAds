(() => {
  const AD_DELAY_MS = 10_000;
  const AD_DURATION_MS = 10_000;
  const CLOSE_AVAILABLE_MS = 5_000;
  const IMAGES = [
    "./images/3.jpg",
    "./images/4.jpg",
    "./images/6.jpg",
    "./images/8.jpg"
  ];

  const overlay = document.getElementById("ad-overlay");
  const adImage = document.getElementById("ad-image");
  const countdown = document.getElementById("ad-countdown");
  const closeButton = document.getElementById("ad-close");
  const adCard = document.getElementById("ad-card");

  const logEvent = (eventName, detail = {}) => {
    console.log("[analytics]", eventName, detail);
  };

  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    document.getElementById("reading-progress").style.width = `${progress}%`;
  };

  const randomImage = IMAGES[Math.floor(Math.random() * IMAGES.length)];

  let adRemaining = AD_DURATION_MS / 1000;
  let countdownTimer;
  let dismissalTimer;

  const dismissAd = (reason) => {
    if (overlay.hidden) return;

    window.clearInterval(countdownTimer);
    window.clearTimeout(dismissalTimer);
    overlay.hidden = true;
    document.body.classList.remove("ad-active");
    closeButton.hidden = true;
    logEvent("ad_dismiss", { reason });
  };

  const showAd = () => {
    adImage.src = randomImage;
    overlay.hidden = false;
    document.body.classList.add("ad-active");
    countdown.textContent = `${adRemaining}s`;
    logEvent("ad_impression", { src: randomImage });

    let viewableTimer;
    const viewabilityObserver = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        viewableTimer = window.setTimeout(() => {
          logEvent("ad_viewable", { threshold: "50% for 1s" });
          viewabilityObserver.disconnect();
        }, 1000);
      } else {
        window.clearTimeout(viewableTimer);
      }
    }, { threshold: [0.5] });
    viewabilityObserver.observe(adCard);

    countdownTimer = window.setInterval(() => {
      adRemaining -= 1;
      countdown.textContent = `${Math.max(adRemaining, 0)}s`;
    }, 1000);

    window.setTimeout(() => closeButton.hidden = false, CLOSE_AVAILABLE_MS);

    dismissalTimer = window.setTimeout(() => {
      dismissAd("ad_timer_complete");
      logEvent("ad_timer_complete", { durationMs: AD_DURATION_MS });
    }, AD_DURATION_MS);
  };

  closeButton.addEventListener("click", () => dismissAd("close_button"));
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  window.addEventListener("load", () => {
    updateProgress();
    window.setTimeout(showAd, AD_DELAY_MS);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !overlay.hidden && !closeButton.hidden) {
      dismissAd("escape");
    }
  });
})();
