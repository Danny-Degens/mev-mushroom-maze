const oracle = document.getElementById("oracle");
const routeEl = document.getElementById("route");
const threatEl = document.getElementById("threat");
const pendingEl = document.getElementById("pending");

const routes = {
  "Backrun Bog": {
    threat: "Medium",
    pending: "58",
    text: "You spot a clean backrun window. The bog is noisy, but the bundle lands before the snipers wake up.",
  },
  "Mint Rush Hollow": {
    threat: "High",
    pending: "103",
    text: "Discord hype is boiling over. Gas wars erupt, mints revert, and late entrants pay the toll to the hollow.",
  },
  "Liquidation Gorge": {
    threat: "Critical",
    pending: "187",
    text: "A single price shove triggers a cascade. The gorge echoes with forced sells and arbitrage crews diving in.",
  },
};

document.querySelectorAll("[data-route]").forEach((button) => {
  button.addEventListener("click", () => {
    const route = button.dataset.route;
    const state = routes[route];
    routeEl.textContent = route;
    threatEl.textContent = state.threat;
    pendingEl.textContent = state.pending;
    oracle.textContent = state.text;
  });
});
