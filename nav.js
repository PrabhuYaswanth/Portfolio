(() => {
  const navToggles = document.querySelectorAll(".nav-toggle");
  const navLinksContainers = document.querySelectorAll(".nav-links");

  navToggles.forEach((toggle, index) => {
    const target =
      navLinksContainers[index] || toggle.closest(".navbar")?.querySelector(".nav-links");
    if (!target) return;

    toggle.addEventListener("click", () => {
      const isOpen = target.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  });

  navLinksContainers.forEach((container) => {
    container.addEventListener("click", (e) => {
      const link = e.target instanceof HTMLElement ? e.target.closest("a") : null;
      if (!link) return;

      navLinksContainers.forEach((c) => c.classList.remove("is-open"));

      if (link.hash && link.getAttribute("href")?.startsWith("#")) {
        const targetId = link.hash.slice(1);
        const section = document.getElementById(targetId);
        if (section) {
          e.preventDefault();
          section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });
})();

