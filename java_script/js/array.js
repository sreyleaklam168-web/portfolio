//console.log(nameArray.length)// property for many values that wee cannot count

const fruit=["Apple", "banana","Coconut","Dragon fruit","Carrot" ];
// console.log(fruit[0]);
// console.log(fruit[1]);
// console.log(fruit[2]);
// console.log(fruit[3]);
// console.log(fruit[4]); 
//console.log(fruit.length) property for many values that wee cannot count
//instead of use console.log one by one, we can use for loop 

//for 
for(let i=0; i<fruit.length; i++){
    console.log(fruit[i]);
}

//for of
console.log("======= for of =======");
for(let f of fruit){
    console.log(f);
}

//forEach
console.log("=====fofrEach loop======");
fruit.forEach((e,i)=>{  //(e,i)=> callback fundtion
    console.log(i,e);
})

console.log("===================");
fruit.forEach(function(e,i){
    console.log(e);// can output i and e
})

let pet= ["Dog", "cat", "hen", "eagle"]
// push : to add element in the end of the last index
pet.push("Bird");
pet.push("Elephant");
console.log("===================================")

//pop: to delelte element in the end of the last inndex
pet.pop()
pet.pop()
console.log(pet)
console.log("===================================");
//unshift: to add element inn the beginning of the first index
pet.unshift("puppy");
console.log(pet);
console.log("===============================");
//shift: to delete element inn the beginning of the first index
pet.shift();
console.log(pet);
console.log("===============================");

//indexOf(): find the num of index
console.log("Index ot dog is",pet.indexOf("Dog"));

//includes: find element in array if found return true if true reuturn false
console.log(pet.includes("eagle"))

//slice: use to slice the index 


//splice: use to 
