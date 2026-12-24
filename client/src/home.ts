export function initHomePage(): void {
  const indexToggle = document.querySelector<HTMLButtonElement>(".index-toggle");
  const chapterRail = document.querySelector<HTMLElement>(".chapter-rail");

  if (indexToggle && chapterRail) {
    indexToggle.addEventListener("click", () => {
      const isOpen = chapterRail.classList.toggle("open");
      indexToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const revealElements = document.querySelectorAll<HTMLElement>(".reveal");
  const chapters = document.querySelectorAll<HTMLElement>("[data-chapter]");
  const sectionLinks = document.querySelectorAll<HTMLElement>("[data-section]");

  if (typeof IntersectionObserver === "undefined") {
    // Keep all content readable in browsers without observer support.
    revealElements.forEach((element) => element.classList.add("in-view"));
  } else {
    try {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.08 },
      );
      revealElements.forEach((element) => revealObserver.observe(element));
    } catch {
      revealElements.forEach((element) => element.classList.add("in-view"));
    }

    try {
      const chapterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = (entry.target as HTMLElement).id;
            sectionLinks.forEach((link) => {
              link.classList.toggle("active", link.dataset.section === id);
            });
          });
        },
        { rootMargin: "-22% 0px -65% 0px" },
      );
      chapters.forEach((chapter) => chapterObserver.observe(chapter));
    } catch {
      // Navigation remains usable even if observing chapters is unavailable.
    }
  }

  const progressFill = document.querySelector<HTMLElement>(".rail-progress span");
  if (progressFill) {
    const updateProgress = (): void => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const percentage =
        scrollableHeight > 0
          ? (window.scrollY / scrollableHeight) * 100
          : 0;
      progressFill.style.width = `${Math.min(100, Math.max(0, percentage))}%`;
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }
}
