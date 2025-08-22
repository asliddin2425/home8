function vaqt(d) {
  let min = Number(d);
  if (isNaN(min) || min < 0) {
    return "Daqiqani manfiy kiritdingiz iltimos qaytadan tekshirib kiriting!!";
  }
  let soat = Math.floor(min / 60);
  let qoldiq = min % 60;
  return `${soat} soat ${qoldiq} daqiqa`;
}
let daqiqa = prompt("Daqiqani kiriting:");
console.log(vaqt(daqiqa));
