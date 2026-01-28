// Написать функцию, которая будет высчитывать сумму чисел от нуля, до параметра, который мы в неё передаем.
function sum(n: number) {
  let total = 0;
  for (let i = 0; i <= n; i++) {
    total = total + i;
  }
  if (!Number.isInteger(n)) {
    total = total + n;
  }
  console.log(total);
}
sum(2.5);
