let numOne, numTwo;

while (true) {
  numOne = prompt('Введіть перше ціле число:');
  numTwo = prompt('Введіть друге ціле число:');

  numOne = Number(numOne);
  numTwo = Number(numTwo);

  if (Number.isInteger(numOne) && Number.isInteger(numTwo) && numOne !== 0 && numTwo !== 0) {
    break;
  }

  alert('Помилка: введіть два цілих ненульових числа!');
}

function findGCD(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}


alert('нсд: ' + findGCD(numOne, numTwo));