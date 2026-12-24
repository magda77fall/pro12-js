const weekdays = [
  "Воскресенье",
  "Понедельник",
  "Вторник",
  "Среда",
  "Четверг",
  "Пятница",
  "Суббота",
];
const months = [
  "января",
  "февраля",
  "марта",
  "апреля",
  "мая",
  "июня",
  "июля",
  "августа",
  "сентября",
  "октября",
  "ноября",
  "декабря",
];

function pluralize(number, forms) {
  const lastTwoDigits = number % 100;
  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
    return forms[2];
  }

  switch (number % 10) {
    case 1:
      return forms[0];
    case 2:
    case 3:
    case 4:
      return forms[1];
    default:
      return forms[2];
  }
}

function padNumber(number) {
  return String(number).padStart(2, "0");
}

function updateDateTime() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const day = now.getDate();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  document.getElementById("long-date").textContent =
    `Сегодня ${weekdays[now.getDay()]}, ${day} ${months[month]} ${year} года, ` +
    `${hours} ${pluralize(hours, ["час", "часа", "часов"])} ` +
    `${minutes} ${pluralize(minutes, ["минута", "минуты", "минут"])} ` +
    `${seconds} ${pluralize(seconds, ["секунда", "секунды", "секунд"])}`;

  document.getElementById("numeric-date").textContent =
    `${padNumber(day)}.${padNumber(month + 1)}.${year} - ` +
    `${padNumber(hours)}:${padNumber(minutes)}:${padNumber(seconds)}`;
}

updateDateTime();
setInterval(updateDateTime, 1000);
