let num;

while (true) {
  num = Number(prompt("Введіть ціле число:"));

  if (Number.isInteger(num) && num !== 0) {
    break;
  }

  alert("Помилка: введіть ненульове ціле число!");
}

let divitors = [];

for (let i = 1; i <= Math.abs(num); i++) {
  if(num % i === 0) {
    divitors.push(i);
  }
}
alert('Дільники числа ' + num + ': ' + divitors.join(", "));