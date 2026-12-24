function lessonB(value) {
  if (typeof value !== "string") {
    alert("Аргумент должен быть строкой.");
    return;
  }

  const trimmedValue = value.trim();
  const characters = Array.from(trimmedValue);

  if (characters.length > 30) {
    return characters.slice(0, 30).join("") + "...";
  }

  return trimmedValue;
}

let result;
while (typeof result !== "string") {
  const bool = confirm("Выберите ответ: ok - строка, отмена - число");
  const length = confirm("Выберите ответ: ok - больше 30, отмена - меньше 30");
  const valueString = length
    ? "1 234 567 8 910 1 234 567 8 910 1 234 567 8 1 234 567 8 910"
    : "1 234 567 8 1 234 567 8";
  const value = bool
    ? valueString
    : Number(valueString.replace(/\s/g, ""));

  result = lessonB(value);
}

console.log(result);
