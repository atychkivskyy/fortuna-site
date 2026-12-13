// Pick up the coins: each adds to its own currency, the way Fortuna keeps wallets apart.
const coins = [...document.querySelectorAll(".coin")];
const tally = document.querySelector(".tally");
const hint = tally.querySelector("span");
const output = tally.querySelector("output");
const reset = tally.querySelector("button");
const lead = document.querySelector(".hero-text");

function count() {
  const totals = {};
  for (const coin of coins.filter((c) => c.classList.contains("taken"))) {
    totals[coin.dataset.currency] = (totals[coin.dataset.currency] ?? 0) + Number(coin.dataset.cents);
  }
  const amounts = Object.entries(totals).map(([symbol, cents]) => {
    const amount = document.createElement("span");
    amount.textContent = `${(cents / 100).toFixed(2)} ${symbol}`;
    return amount;
  });
  output.replaceChildren(...amounts);
  hint.hidden = amounts.length > 0;
  reset.hidden = amounts.length === 0;
}

for (const coin of coins) {
  coin.addEventListener("click", () => {
    coin.classList.add("taken");
    count();
    (coins.find((c) => !c.classList.contains("taken")) ?? reset).focus({ preventScroll: true });
  });
}
reset.addEventListener("click", () => {
  coins.forEach((coin) => coin.classList.remove("taken"));
  count();
  coins[0].focus({ preventScroll: true });
});

// On a phone the coins lie in the gap between the text and the screenshot.
const place = () => document.documentElement.style.setProperty("--table", `${lead.offsetTop + lead.offsetHeight + 20}px`);
new ResizeObserver(place).observe(lead);
tally.hidden = false;
