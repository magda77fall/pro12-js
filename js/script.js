const week = [
  "Понедельник",
  "Вторник",
  "Среда",
  "Четверг",
  "Пятница",
  "Суббота",
  "Воскресенье",
];

const todayIndex = (new Date().getDay() + 6) % 7;
const days = document.getElementById("week").getElementsByTagName("span");

week.forEach(function (day, index) {
  days[index].textContent = day;

  if (index >= 5) {
    days[index].style.fontStyle = "italic";
  }

  if (index === todayIndex) {
    days[index].style.fontWeight = "bold";
  }
});
