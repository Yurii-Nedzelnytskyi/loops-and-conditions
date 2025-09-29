let num;

while (true) {
  num = prompt("Введіть п’ятирозрядне число:");

  num = Number(num);

  if (Number.isInteger(num) && num >= 10000 && num <= 99999) {
    break;
  }

  alert("Помилка: введіть п’ятирозрядне число!");
}
let str = String(num);
let reversed = str.split("").reverse().join("");

if (str === reversed) {
  alert(num + " — це паліндром");
} else {
  alert(num + " — це не паліндром");
}