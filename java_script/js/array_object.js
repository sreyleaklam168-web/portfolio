const students=[
    {
        id:1,
        name:"Dara",
        gender:"Male",
    },
    {
        id:2,
        name:"Dara",
        gender:"Male",
    },
    {
        id:3,
        name:"Dara",
        gender:"Male",
    },
]
console.log(students[0].id);
console.log(students[0].name);
console.log(students[0].gender);

console.log(students[1].id);
console.log(students[1].name);
console.log(students[1].gender);

console.log(students[2].id);
console.log(students[2].name);
console.log(students[2].gender);
console.log("=======================================")

//for
for(let i=0; i<students.length; i++){
    console.log("ID= "+students[i].id);
    console.log("Name= "+students[i].name);
    console.log("Gender= "+students[i].gender);
}
 console.log("================================================");

//forEach
students.forEach((element,index)=>{
    console.log("ID= "+element.id); //instead of +element we can use ${element} in ``
    console.log("Name= "+element.name);
    console.log("Gender= "+element.gender);
})
console.log("===============================================");

let element={id:1,name:'Dara',gender:'male'};
let element1={id:2,name:'Leak',gender:'female'};
let element2={id:3,name:'Kea', gender:'male'};
console.log(element);
console.log(element1);
console.log(element2);

// console.log(element.name)
// console.log(element.gender)