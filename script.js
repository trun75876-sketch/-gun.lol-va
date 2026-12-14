const themeToggle = document.getElementById("themeToggle");
const copyButton = document.getElementById("copyButton");
const copyText = document.getElementById("copyText");
const toast = document.getElementById("toast");

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light") ? "☾" : "◐";
});

copyButton?.addEventListener("click", async () => {
  const text = window.location.href;
  try {
    await navigator.clipboard.writeText(text);
    copyText.textContent = "COPIED!";
    toast.textContent = "Profile link copied";
  } catch {
    toast.textContent = "Copy is unavailable in this browser";
  }
  toast.classList.add("show");
  window.setTimeout(() => {
    toast.classList.remove("show");
    copyText.textContent = "COPY PROFILE LINK";
  }, 1800);
});


// Smooth custom cursor: hidden on touch devices and reduced-motion settings.
const cursorDot = document.querySelector(".cursor-dot");
const cursorGlow = document.querySelector(".cursor-glow");
if (window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let glowX = targetX;
  let glowY = targetY;

  window.addEventListener("pointermove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    cursorDot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
  }, { passive: true });

  const animateCursor = () => {
    glowX += (targetX - glowX) * 0.16;
    glowY += (targetY - glowY) * 0.16;
    cursorGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
    requestAnimationFrame(animateCursor);
  };
  animateCursor();

  document.querySelectorAll("a, button").forEach((item) => {
    item.addEventListener("pointerenter", () => cursorGlow.classList.add("cursor-hover"));
    item.addEventListener("pointerleave", () => cursorGlow.classList.remove("cursor-hover"));
  });
}

// Browsers generally require a user click before audio can start.
const backgroundAudio = document.getElementById("backgroundAudio");
const audioToggle = document.getElementById("audioToggle");
const audioIcon = document.getElementById("audioIcon");
const audioLabel = document.getElementById("audioLabel");

audioToggle?.addEventListener("click", async () => {
  if (backgroundAudio.paused) {
    try {
      await backgroundAudio.play();
      audioIcon.textContent = "Ⅱ";
      audioLabel.textContent = "PAUSE AUDIO";
      audioToggle.setAttribute("aria-label", "Pause background audio");
      audioToggle.setAttribute("aria-pressed", "true");
      document.getElementById("audioControl").classList.add("is-playing");
    } catch {
      audioLabel.textContent = "AUDIO UNAVAILABLE";
    }
  } else {
    backgroundAudio.pause();
    audioIcon.textContent = "▶";
    audioLabel.textContent = "PLAY AUDIO";
    audioToggle.setAttribute("aria-label", "Play background audio");
    audioToggle.setAttribute("aria-pressed", "false");
    document.getElementById("audioControl").classList.remove("is-playing");
  }
});
