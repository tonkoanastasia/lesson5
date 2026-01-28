// Написать функцию, которая будет высчитывать сумму чисел от нуля, до параметра, который мы в неё передаем.
function sum(n: number) {
  let total = 0;
  for (let i = 0; i <= n; i++) {
    total = total + i;
  }
  console.log(total);
}
sum(2);
