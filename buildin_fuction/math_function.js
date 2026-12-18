/*
random()
round()
floor()
ceil()
min()
max()
pow()
sqrt()
*/

// let randomNumber= Math.random();
// console.log(randomNumber)

// console.log("==================================================")
// let number1=5.4;
// let number2=5.6;
// console.log(Math.round(number1))
// console.log(Math.round(number2))


// //
// console.log("==================================================")
// let number3=5.9;
// let number4=5.3;
// console.log(Math.floor(number3))
// console.log(Math.floor(number4))

// console.log("==================================================")
// let num4=5.6
// let num5=5.3
// console.log(Math.ceil(num4));
// console.log(Math.ceil(num5));

// console.log("==================================================")
// console.log(Math.max(10,20,30));
// console.log(Math.min(10,20,30));


// console.log("==================================================")
// console.log(Math.pow(2,3))
// console.log(Math.sqrt(64))
// console.log("==================================================")



// let randomNumber=Math.random();
// console.log(Math.floor(randomNumber*10)+1)// number eqaul 1 to 10


/*
length();
toLowerCase();
toUpperCase();
trim();
trimStart();
trimEnd();
inClude();
indexOf();
slice();
split();
replace();
replaceAll();
concate();
startWith();
endWith();
charAt();
*/

let name="Kok Dara";
console.log(name.length);
console.log(name.toLowerCase());
console.log(name.toUpperCase());

let text="         Hello      ";
console.log(text.trim())

let text1="Hello world"
let isFound= text1.toLowerCase().includes("" .toLowerCase());
console.log(isFound);

let findIndex= text1.indexOf("w");

console.log(text1[findIndex]);

let text2= "I love JavaScript, Javascript"
let textReplace= text2.replace("JavaScript","Python");

console.log(text2);
console.log(textReplace);
 
let text2Replace =text2.replaceAll("Javascript","Python");

let text3= "Hello, Javascript, and , phython";
let Javascript= text3.slice(0,5);
console.log(Javascript)

let arrayText3= text3.split(",");
console.log(arrayText3);

let username="Srey"
let lastname="Leak"
let fullname=username.concat("",lastname);
console.log(fullname);

console.log(fullname.startsWith("S"));
console.log(fullname.endsWith("y"));

console.log(fullname.charAt(1));