const button= document.getElementById("btn")
const message= document.getElementById("message")
const body= document.getElementsByTagName("body")

let isDark=false;
function changeTheme(){
    
    isDark=!isDark;
    if(isDark){
        button.textContent="light"
        body.style.background="dark"
        body.style.color="White"
        message.textContent="Is Dark mode"
    }else{
        button.textContent="dark"
        body.style.background="light"
        body.style.color="black"
        message.textContent="Is light mode"
    }
    
}
button.addEventListener('click',changeTheme)