import { adventCandleCount } from "./advent.js";

function updateWreath() {
  const count = adventCandleCount(new Date());
  document.querySelectorAll("[data-candle]").forEach((candle) => {
    candle.classList.toggle("is-lit", Number(candle.dataset.candle) <= count);
  });
  document.getElementById("status-text").textContent = count
    ? `${count} of 4 candles lit · ${["First", "Second", "Third", "Fourth"][count - 1]} Advent`
    : "The candles are resting until Advent.";
  document.getElementById("wreath-description").textContent =
    `${count} of the four candles are lit, according to the date in Germany.`;
}

updateWreath();
setInterval(updateWreath, 60_000);
