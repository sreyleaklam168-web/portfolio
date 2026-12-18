const studentForm= document.getElementById("student-form")
const studentName= document.getElementById("student-name")
const btnAdd= document.getElementById("btn-add");
const studentList= document.getElementById("student-list")
const studentCount= document.getElementById("student-count")
const empty= document.getElementById("empty-message")


let totalStudent=0;
function updateTotalStudent(){
    studentCount.textContent= `Total student ${totalStudent}`
}
function updateEmptyMessage(){
    if(totalStudent!=0){
        emptyMessage.style.display="none"
    }else{
        emptyMessage.style.display="block"
    }
}
studentForm.addEventListener("submit",(event)=>{
    event.preventDefault();
    const key = event.type;
    console.log(key);
    const name= studentName.value;
    if(name.trim()==""){
        alert("Please input ur name");
        return
    }
    totalStudent++;
    updateTotalStudent();
    updateEmptyMessage();
    createStudent(name);

    studentForm.reset();
    studentName.focus();
})

function createStudent(name){
    const div= document.createElement("div");
    div.classList.add("student-card");
    const h3= document.createElement("h3")
    h3.textContent=name;
    const btnDelete= document.createElement("button")
    btnDelete.textContent="Delete"
    btnDelete.classList.add("btn-delete");
    div.append(h3,btnDelete);
    studentList.append(div)

    btnDelete,addEventListener("click",(e)=>{
        e.preventDefault();
        let isDelete= confirm("Are u sure?");
        if(isDelete){
            div.remove();
            totalStudent--;
            updateTotalStudent();
            updateEmptyMessage();
        }
    })
}