function toUSD(amount) {
  if (isNaN(amount) || amount < 0) {
    return "Noto‘g‘ri ma‘lumot";
  }
  let usd = amount / 12500;
  return usd.toFixed(2) + " USD";
}
let amount = prompt("Summa kiriting:");
console.log(toUSD(amount));