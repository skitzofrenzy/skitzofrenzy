const year = document.querySelector("#current-year");
const navLinks = document.querySelectorAll(".site-nav a");
const sections = document.querySelectorAll("main section[id]");
const dialogs = document.querySelectorAll("dialog");
const runoutDialog = document.querySelector("#runout-dialog");
const aboutDialog = document.querySelector("#about-dialog");

if (year) {
  year.textContent = new Date().getFullYear();
}

function openDialog(dialog) {
  if (dialog && typeof dialog.showModal === "function") {
    dialog.showModal();
  }
}

document.querySelector("[data-open-project='runout']")?.addEventListener("click", () => {
  openDialog(runoutDialog);
});

document.querySelector("[data-open-about]")?.addEventListener("click", () => {
  openDialog(aboutDialog);
});

dialogs.forEach((dialog) => {
  dialog.querySelector("[data-close-dialog]")?.addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("click", (event) => {
    const bounds = dialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom;

    if (clickedOutside) {
      dialog.close();
    }
  });
});

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

      if (!visibleSection) {
        return;
      }

      navLinks.forEach((link) => {
        const isCurrent = link.hash === `#${visibleSection.target.id}`;
        link.classList.toggle("active", isCurrent);

        if (isCurrent) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    },
    { rootMargin: "-25% 0px -60%", threshold: [0.1, 0.3] }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}
