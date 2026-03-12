
document.addEventListener("DOMContentLoaded", initialise);

function initialise(){
    display();
}
function handleFormSubmit(event){
    event.preventDefault();
    const editId=sessionStorage.getItem("expenseId");
    if(editId){
        updateData();
        return;
    }
    let amount=event.target.amount.value;
    let desc=event.target.desc.value;
    let select=event.target.category.value;
    let id=new Date().toString();   
    let obj={
        id,amount,desc,select
    }
    let expenseList=JSON.parse(localStorage.getItem("expenseList"))||[];
    expenseList.push(obj);
    localStorage.setItem("expenseList",JSON.stringify(expenseList));
    display();
}
function display(){
    let ul=document.querySelector("ul");
    ul.innerHTML="";
    let expenseList=JSON.parse(localStorage.getItem("expenseList"))||[];
    for(let item of expenseList){
       let li=document.createElement("li");
       li.textContent=`${item.amount}-${item.desc}-${item.select}`;
       let delbtn=document.createElement("button");
       delbtn.textContent="Delete";
       let editBtn=document.createElement("button");
       editBtn.textContent="Edit";
       delbtn.addEventListener("click",()=>deleteData(item.id,li));
       editBtn.addEventListener("click",()=>editData(item.id));
       li.appendChild(delbtn);
       li.appendChild(editBtn);
       ul.appendChild(li);
        }
}
function deleteData(id,li){
let expenseList=JSON.parse(localStorage.getItem("expenseList"))||[];
let updated=[];
for(let i=0;i<expenseList.length;i++){
    if(id!==expenseList[i].id){
       updated.push(expenseList[i]);
    }
}
localStorage.setItem("expenseList",JSON.stringify(updated));
li.remove();
}
function editData(id){
let expenseList=JSON.parse(localStorage.getItem("expenseList"))||[];
for(let i=0;i<expenseList.length;i++){
    if(id===expenseList[i].id){
        document.getElementById("amount").value=expenseList[i].amount;
        document.getElementById("desc").value=expenseList[i].desc;
        document.getElementById("category").value=expenseList[i].category;
        sessionStorage.setItem("expenseId",expenseList[i].id);
        break;
    }
    
}
}
function updateData(){
    let editId=sessionStorage.getItem("expenseId");
    let expenseList=JSON.parse(localStorage.getItem("expenseList"));
    let amount=document.getElementById("amount").value;
    let desc=document.getElementById("desc").value;
    let select=document.getElementById("category").value;
    for(let i=0;i<expenseList.length;i++){
    if(editId===expenseList[i].id){
        expenseList[i].amount=amount;
        expenseList[i].desc=desc;
        expenseList[i].category=select;
    }
}
    localStorage.setItem("expenseList",JSON.stringify(expenseList));
    sessionStorage.removeItem("expenseId");
    display();
}