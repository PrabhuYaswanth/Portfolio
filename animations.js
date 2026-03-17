(() => {
  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document
      .querySelectorAll(".reveal, .tilt-on-hover, .skill-card, .project-card, .profile-card")
      .forEach((el) => revealObserver.observe(el));
  }

  const hero = document.querySelector(".hero");
  const orbits = document.querySelectorAll(".gradient-orbit");
  if (hero && orbits.length && !prefersReducedMotion) {
    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      orbits.forEach((orbit, index) => {
        const intensity = (index + 1) * 6;
        orbit.style.transform = `translate3d(${x * intensity}px, ${y * intensity}px, 0)`;
      });
    });
  }

  const ripples = document.querySelectorAll(".ripple");
  ripples.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.remove("is-animating");
      void btn.offsetWidth;
      btn.classList.add("is-animating");
      window.setTimeout(() => btn.classList.remove("is-animating"), 260);
    });
  });

  const tilts = document.querySelectorAll(".tilt-on-hover");
  if (!prefersReducedMotion) {
    tilts.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateX = y * -8;
        const rotateY = x * 10;
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }
})();

