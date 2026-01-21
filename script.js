

let todlist=document.getElementById("todolist");
let inputfield=document.getElementById("inputField");

function additem(){
    let listitem=document.createElement("li");
    listitem.setAttribute("class","listitem");
    listitem.innerHTML=inputfield.value;
    todlist.appendChild(listitem)
    document.getElementById("inputField").value="";
}