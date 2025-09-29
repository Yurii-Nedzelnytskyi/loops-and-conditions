let numOne, numTwo

while (true) {
  numOne = prompt('Введіть перше число диапазону')
  numTwo = prompt('Введіть друге число диапазону')

  numOne = Number(numOne)
  numTwo = Number(numTwo)
  if (!isNaN(numOne) && !isNaN(numTwo)) {
    break
  }
  alert('Помилка: потрібно ввести два числа! Спробуйте ще раз.')
}
let sum = 0
if (numOne === numTwo) {
  sum = numOne
} else if (numOne < numTwo) {
  for (let i = numOne; i <= numTwo; i++) {
    sum += i
  }
} else {
  for (let i = numTwo; i <= numOne; i++) {
    sum += i
  }
}
alert(`Сума всіх чисел диапазону = ${sum}`)