const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

const toggles = document.querySelectorAll(".lab-toggle");
const figures = document.querySelectorAll(".lab-figure");
const copies = document.querySelectorAll(".lab-copy");

toggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const target = toggle.dataset.target;

    toggles.forEach((button) => {
      const isActive = button === toggle;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    figures.forEach((figure) => {
      figure.classList.toggle("is-active", figure.dataset.panel === target);
    });

    copies.forEach((copy) => {
      copy.classList.toggle("is-active", copy.dataset.copy === target);
    });
  });
});
