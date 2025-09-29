let sum;

while (true) {
  sum = Number(prompt("Введіть суму покупки:"));

  if (!isNaN(sum) && sum > 0) {
    break;
  }

  alert("Помилка: введіть правильну суму!");
}

let discount = 0;

if (sum >= 200 && sum < 300) {
  discount = 3;
} else if (sum >= 300 && sum < 500) {
  discount = 5;
} else if (sum >= 500) {
  discount = 7;
}

let total = sum - (sum * discount / 100);

alert("Сума до оплати зі знижкою: " + total.toFixed(2) + " грн (знижка " + discount + "%)");