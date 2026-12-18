/*

*/
// 1.none return function no parameter
function greeting(){
    console.log("Hello")
}
greeting();

// 2.none return function with parameter
function student(name,score){
    console.log(`${name}`);
    console.log(`${score}`);
}
student("Leak", 50);
//3.return function without parameter
function sub(){
    let a=10;
    let b=20;
    return a-b;
}
let result= sub();
console.log(sub());

//4.return function with parameter
function add(a,b){
    let result=a+b;//- * % works as logic
    return result;
}
let res=add(10,20);
console.log(res);
console.log(add("10",20));
console.log(add(20,30));

//expression function
const welcome= function(){
    console.log("Hi");
}
welcome();

//arrow function
const car= (model) =>{
    console.log(`Driving car`);
    console.log(`Car model is ${model}`)
}

car();




