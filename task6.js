function countLetter(text, char) {
  if (char.length !== 1) return "Faqat bitta belgi kiriting!";
  text = text.toLowerCase();
  char = char.toLowerCase();

  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === char) count++;
  }
  return count;
}
let text = prompt("Matnni kiriting:");
let char = prompt("Qaysi belgini hisoblashni xohlaysiz?");
console.log(countLetter(text, char));