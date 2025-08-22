function digits(text) {
  let result = "";
  for (let i = 0; i < text.length; i++) {
    let ch = text[i];
    if (ch >= "0" && ch <= "9") result += "*";
    else result += ch;
  }
  return result;
}
let text = prompt("Matnni kiriting:");
console.log(digits(text));
