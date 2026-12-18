const tableData= document.getElementById("data")
const students=[
    {
        id:1,
        name:"Dara",
        gender:"Male",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJAMsdfXHAge1xJ_lrsiwwveGtnPJ8s_rSH_fcsQW6kc3tsJP74s_9x2A&s=10",

    },
    {
        id:2,
        name:"Thida",
        gender:"Female",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr_J4K1MJtIxy8sfDsSNyoneRMnxmmeWL-1H-VYeSVEGXDAt8slL0OANA&s=10",

    },
    {
        id:3,
        name:"Nita",
        gender:"Female",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaxkgpcMwE3O3qVi0nUqwrccuh0Gf2XVONNqzt9WW7IYOlR5J7o2TdDTs&s=10",

    },
    {
        id:4,
        name:"Kovid",
        gender:"Male",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU99tPox9YlF6X4ir7TZl5jJ2wWplTc0bLFPQ8oc0smQ&s=10"

    }
];
// let tr = ""; //when u click on button the table gonna add 4more talbes
function showPerson() {
    let tr = ""; //when click it wont add more tables
    students.forEach((person) => {
        tr += `
        <tr>
            <td>${person.id}</td>
            <td>${person.name}</td>
            <td>${person.gender}</td>
            <td>
                <img width="100" src="${person.image}" >
            </td>
        </tr>
        `;
    });
    tableData.innerHTML = tr;  //override the old variable
}