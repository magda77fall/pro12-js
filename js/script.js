const num = 266219;

let numbers = num.toString().split("");

let resultNum = 1;
for (let i = 0; i < numbers.length; i++) {
  resultNum *= numbers[i];
}
console.log(resultNum);

resultNum **= 3;
console.log(resultNum.toString().slice(0, 2));
