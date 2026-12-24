const arr = [];
arr.push("12345", "23456", "34567", "45678", "56789", "20123", "98765");

for (const value of arr) {
  if (value.startsWith("2") || value.startsWith("4")) {
    console.log(value);
  }
}

for (let number = 2; number <= 100; number++) {
  let isPrime = true;

  for (let divisor = 2; divisor * divisor <= number; divisor++) {
    if (number % divisor === 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime) {
    console.log(number + " - Делители этого числа: 1 и " + number);
  }
}
