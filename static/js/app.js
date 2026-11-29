/* INOAC SWC — small page behaviour (D-037). Pages work without it; htmx is loaded separately. */

document.addEventListener("click", (event) => {
  // Print buttons: <button type="button" data-print>
  if (event.target.closest("[data-print]")) {
    window.print();
    return;
  }
  // Journey map: mark the box that was clicked as selected (the side panel loads with htmx).
  // On a tablet the panel sits below the map: bring it into view once it has loaded.
  const step = event.target.closest("[data-step]");
  if (step) {
    document.querySelectorAll("[data-step]").forEach((box) => {
      const selected = box === step;
      box.classList.toggle("is-selected", selected);
      box.setAttribute("aria-current", selected ? "true" : "false");
    });
  }
});

document.addEventListener("htmx:afterSwap", (event) => {
  const panel = event.detail.target;
  if (panel && panel.id === "step-panel" && panel.getBoundingClientRect().top > window.innerHeight * 0.6) {
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});
