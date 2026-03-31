//let score = 33;
//let score = "33";
//let score = "33abc";
//let score = null;
//let score = undefined;
//let score = true;
let score = "pavan";
console.log(typeof score);
console.log(typeof (score));

let valueInNumber = Number(score); // Here word Number is converting the score to number forcefully. Number is the premetive datatype
console.log(typeof (valueInNumber));
console.log(valueInNumber);

// "33" => 33 (string is converted to number)
//  "33abc" => NaN (Not a Number)
//  true => 1; false => 0;

//let isLoggedIn = 1;
// let isLoggedIn = 0;
let isLoggedIn = "pavan";
let booleanIsLoggedIn = Boolean(isLoggedIn);
console.log(booleanIsLoggedIn);

// 1 => true; 0 => false;
// "" => false;
// "pavan" => true;

let someNumber = 33;
let someString = String(someNumber);
console.log(someString);
console.log(typeof someString);

