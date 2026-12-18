//event name
// .click
// .doubleClick
// .mouseover or  mouseenter
// .mouseout or mouseleave
// .keydown
// .keyup
// .input
// .change
// .submit
// .focus
// .blur


const button= document.getElementById("btn")
const messsage= document.getElementById("message")
// 1.arrow function
// button.addEventListener('click', ()=>{
//     alert('Hello')
//     message.textContent="Hiiiiiii"
// })

// 2.annoonymous function
// button.addEventListener("click", function(){
//     message.textContent="Click me";
// })

// 3.name of function
function changeColor(){
    message.style.color="red"
}

button.addEventListener('click',changeColor)