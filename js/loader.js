const mobileQuery = window.matchMedia("(max-width: 1100px)");

async function loadApp() {
  if (mobileQuery.matches) {
    await import("./mobile.js?v=20261226-r2");
    return;
  }

  await import("./desktop.js?v=20261226-r2");
}

mobileQuery.addEventListener("change", () => {
  window.location.reload();
});

loadApp();