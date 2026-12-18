/*
keyword objectname={
    key: value
    }
*/

const student={
    id:1,
    name:"Dara",
    gender:"Male",
    score:100,
}
console.log(`ID=${student.id} , Name=${student.name} , Gender=${student.gender}`)

student.name="Leak"
console.log(student);

//delete properties: use "delete"

//bracket

//for in loop

// for(let key objectName){

// }
for(let key in student){
//console.log(key);
    console.log(`${key}: ${student.key}`)
}