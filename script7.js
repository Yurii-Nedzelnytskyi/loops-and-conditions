let num;
let positive = 0;
let negative = 0;
let zero = 0;
let even = 0;
let odd = 0;

for (let i = 1; i <= 10; i++) {
  num = Number(prompt(`Введіть число ${i}:`));

  if (isNaN(num)) {
    alert("Помилка: введіть число!");
    i--;
    continue;
  }

  if (num > 0) {
    positive++;
  } else if (num < 0) {
    negative++;
  } else zero++;

  if (num % 2 === 0) {
    even++;
  } else odd++;
}

alert(
  `Статистика:\n` +
  `Додатні: ${positive}\n` +
  `Від’ємні: ${negative}\n` +
  `Нулі: ${zero}\n` +
  `Парні: ${even}\n` +
  `Непарні: ${odd}`
);