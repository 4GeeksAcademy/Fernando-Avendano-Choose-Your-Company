for (const menu of document.querySelectorAll("details[data-mobile-navigation]")) {
  const summary = menu.querySelector("summary");
  if (!summary) throw new Error("Mobile navigation is missing its summary.");

  menu.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      summary.focus();
    }
  });

  menu.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menu.open = false;
    }
  });
}
