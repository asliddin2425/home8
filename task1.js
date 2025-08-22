function checkPassword1(password) {
  if (password.length < 8) return "Kuchsiz parol: 8 belgidan kam";

  let upper = false, lower = false, digit = false;

  for (let i = 0; i < password.length; i++) {
    let p= password[i];

    if (p >= "A" && p <= "Z") upper = true;
    else if (p >= "a" && p <= "z") lower = true;
    else if (p >= "0" && p <= "9") digit = true;

    if (upper && lower && digit) return "Kuchli parol";
  }

  if (!upper) return "Kuchsiz parol: Katta harf yo‘q";
  if (!lower) return "Kuchsiz parol: Kichik harf yo‘q";
  return "Kuchsiz parol: Raqam yo‘q";
}

let password = prompt("Parolni kiriting:");
alert(checkPassword1(password));