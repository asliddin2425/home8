function chekniHisobla(narx, miqdor) {
  if (isNaN(narx) || isNaN(miqdor)) {
    return "Noto‘g‘ri ma‘lumot";
  }

  narx = Number(narx);
  miqdor = Number(miqdor);

  let umumiy = narx * miqdor;

  if (umumiy > 100000) {
    let chegirmali = umumiy * 0.9;
    return `${Math.round(chegirmali)} (Chegirma qo‘llandi:)`;
  }

  return Math.round(umumiy);
}
let narxi = prompt("Mahsulot narxini kiriting:");
let miqdori = prompt("Miqdorini kiriting:");
console.log(chekniHisobla(narxi, miqdori));