//let score = 33;
//let score = "33";
//let score = "33abc";
//let score = null;
//let score = undefined;
//let score = true;
let score = "pavan";
// console.log(typeof score);
// console.log(typeof (score));

let valueInNumber = Number(score); // Here word Number is converting the score to number forcefully. Number is the premetive datatype
// console.log(typeof (valueInNumber));
// console.log(valueInNumber);

// "33" => 33 (string is converted to number)
//  "33abc" => NaN (Not a Number)
//  true => 1; false => 0;

//let isLoggedIn = 1;
// let isLoggedIn = 0;
let isLoggedIn = "pavan";
let booleanIsLoggedIn = Boolean(isLoggedIn);
// console.log(booleanIsLoggedIn);

// 1 => true; 0 => false;
// "" => false;
// "pavan" => true;

let someNumber = 33;
let someString = String(someNumber);
// console.log(someString);
// console.log(typeof someString);

// *************************************** Operations  *************************************** 

// Defination: Operation means performing action on two values and giving the output

let value = 3;
// console.log(value);

let negValue = -value;
// console.log(negValue);

// console.log(2 + 2);
// console.log(2 - 2);
// console.log(2 * 2);
// console.log(2 ** 3);
// console.log(2 / 2);
// console.log(2 % 3);

let str1 = "Hello";
let str2 = " Pavan";
let str3 = str1 + str2;
// console.log(str3);

// console.log("1" + 2);
// console.log(1 + "2");
// console.log("1" + "2");
// console.log(1 + 2 + "2");
// console.log((3 + 4) * 5 % 3);

console.log(true);
console.log(+true);
console.log(+"");

let num1, num2, num3
num1 = num2 = num3 = 2 + 2;

console.log(num1);

let gameCounter = 100;
gameCounter++;
console.log(gameCounter);

// For detailed knowledge study on mdn js prefix and postfix (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Increment)
// https://tc39.es/ecma262/#sec-abstract-operations