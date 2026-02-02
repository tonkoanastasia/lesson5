// Провести рефакторинг задачи так, чтобы код (toString().padStart(2, "0")) не повторялся, вынести его в отдельную функцию и использовать
// Саму задачу обернуть в отдельную функцию getDate, которая принимает в качестве параметра произвольную дату в формате '2026-10-22T22:10:15'
//* Проверить валидна ли дата в переданном параметре

function pad2(value: number): string {
  return value.toString().padStart(2, "0");
}
function getDate(dateString: string): string {
  const date = new Date(dateString); // берём дату из параметра

  const day = pad2(date.getDate());
  const month = pad2(date.getMonth() + 1);
  const year = date.getFullYear();

  const hours = pad2(date.getHours());
  const minutes = pad2(date.getMinutes());
  const seconds = pad2(date.getSeconds());

  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
}
console.log(getDate("2026-10-22T22:10:15"));
/* - я не совсем поняла про параметр и поэтому два варианта - выше с передаваемой датой в параметре; закоменченный - всегда сегодняшняя дата
function pad2(value: number): string {
  return value.toString().padStart(2, "0");
}

function getDate(date: Date): string {
  const day = pad2(date.getDate());
  const month = pad2(date.getMonth() + 1);
  const year = date.getFullYear();

  const hours = pad2(date.getHours());
  const minutes = pad2(date.getMinutes());
  const seconds = pad2(date.getSeconds());

  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
}

const now = new Date();
console.log(getDate(now)); */
