//localStorage("key","name")
//setitem
//getItem
//remove
//clear
localStorage.setItem("name","Dara")// Dara or 20 is a string
localStorage.setItema("age","20")

let name= localStorage.getItem("name");
let age= localStorage.getItem("age");
console.log(name)
console.log(age)

localStorage.removeItem(name)
document.write(name+"<br>")
document.write(age);

//if key is an object we have to write it as json format to convert object to string because in localStorage they're string
//import and export
const getUser= localStorage.getItem()