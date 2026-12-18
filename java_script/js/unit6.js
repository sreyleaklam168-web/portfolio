//Condition
// 1.if
// 2.if else
// 3.if else if else
// 4.switch
// 5.ternary

// if
// let age=16;
// if(age>=18)
//     console.log("True");
// else
//     console.log("False");

// // ternary
// let score=50;
// let result=(score>=50)?'A':'B';
// console.log(result);

//switch statement
let day= new Date();
console.log(day.getDay())
switch(day.getDay()){
    case 1:{
        console.log("Monday");
        break;
    }
    case 2:{
        console.log("Tuesday");
        break;
    }
    case 3: {
        console.log("Wednesday");
        break;
    }
    case 4:{
        console.log("Thursday");
        break;
    }
    case 5:{
        console.log("Friday");
        break;
    }
    case 6:{
        console,log("saturday");
        break;
    }
    case 0: {
        console.log("Sunday");
        break;
    }
}
