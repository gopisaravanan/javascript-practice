/*
  JAVASCRIPT HOISTING
In other scripting/server side languages, variables or functions must be
declared before using it.
In javascript, variables and functions can be used before declaring it. The
javascript compiler moves all the declarations of variables and functions on
top. so there will not be any error. This is called hoisting
*/

// 1. var hoisting
console.log(a); // undefined

var a = 10;

// 2. let and const hoisting (TDZ)
// console.log(b); // ReferenceError

let b = 20;

// console.log(c); // ReferenceError

const c = 30;

// 3. Function declaration hoisting
sayHello(); // Hello World

function sayHello() {
  console.log('Hello World');
}

// 4. Function expression hoisting

// sayWelcome(); // TypeError

var sayWelcome = function () {
  console.log('Welcome');
};

sayWelcome(); // Welcome
