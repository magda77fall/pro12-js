let lang = confirm("Выберите язык: ok - Русский, отмена - English");
if (lang) {
  lang = "ru";
} else {
  lang = "en";
}

const days = "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday";
const ruDays =
  "Понедельник, Вторник, Среда, Четверг, Пятница, Суббота, Воскресенье";

if (lang === "ru") {
  console.log(ruDays);
} else {
  console.log(days);
}

switch (lang) {
  case "ru":
    console.log(ruDays);
    break;
  default:
    console.log(days);
}

const daysByLanguage = {
  en: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ],
  ru: [
    "Понедельник",
    "Вторник",
    "Среда",
    "Четверг",
    "Пятница",
    "Суббота",
    "Воскресенье",
  ],
};

console.log(daysByLanguage[lang].join(", "));

let bool1 = confirm("Вы Артем?");
let bool2 = confirm("Вы Александр?");

let namePerson;

if (bool1 === false && bool2 === false) {
  namePerson = prompt("Введите ваше имя");
} else if (bool1 === true && bool2 === true) {
  namePerson = prompt("У вас не может быть два имени, Введите ваше имя");
} else if (bool1 === true && bool2 === false) {
  namePerson = "Артем";
} else {
  namePerson = "Александр";
}

const personRole =
  namePerson === "Артем"
    ? "директор"
    : namePerson === "Александр"
      ? "преподаватель"
      : "студент";
console.log(personRole);
