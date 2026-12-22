(() => {
  "use strict";

  // Scroll progress bar
  const bar = document.getElementById("progress-bar");
  function updateProgress() {
    if (!bar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    bar.style.width = `${pct.toFixed(1)}%`;
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }

  // Theme blue accent toggle on COPY interaction (matches index.html behavior)
  let themeLocked = false;
  const setBlue = (on) => document.documentElement.classList.toggle("theme-blue", on);

  // Generic terminal blocks (.term) with optional OS tabs and copy buttons
  document.querySelectorAll(".term").forEach((term) => {
    const cmdText = term.querySelector("[data-cmd-text]");
    const promptEl = term.querySelector("[data-cmd-prompt]");
    const copyBtn = term.querySelector("[data-copy-btn]");
    const tabs = term.querySelectorAll(".os-tab[data-cmd]");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((b) => {
          const active = b === tab;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        if (cmdText) cmdText.textContent = tab.getAttribute("data-cmd") || "";
        if (promptEl) promptEl.textContent = tab.getAttribute("data-prompt") || "$ ";
      });
    });

    if (!copyBtn) return;
    const defaultLabel = copyBtn.textContent || "COPIER";
    copyBtn.addEventListener("pointerenter", () => setBlue(true));
    copyBtn.addEventListener("pointerleave", () => setBlue(themeLocked));
    copyBtn.addEventListener("focus", () => setBlue(true));
    copyBtn.addEventListener("blur", () => setBlue(themeLocked));
    copyBtn.addEventListener("click", async () => {
      themeLocked = true;
      setBlue(true);
      const value = cmdText ? cmdText.textContent || "" : "";
      try {
        await navigator.clipboard.writeText(value);
      } catch (_) {}
      copyBtn.textContent = "COPIÉ";
      copyBtn.classList.add("copied");
      setTimeout(() => {
        copyBtn.textContent = defaultLabel;
        copyBtn.classList.remove("copied");
      }, 1500);
    });
  });
})();
