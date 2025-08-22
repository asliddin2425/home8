function shortName(str) {
  let parts = str.split(" ");
  if (parts.length !== 2) {
    return " Brother ism va familiyani to‘g‘ri kiriting";
  }
  return parts[0][0] + ". " + parts[1];
}
let str = prompt("Ism va familiyani kiriting:");
console.log(shortName(str));