const input = document.querySelector('input');
const todoList = document.querySelector('.todo');
const doneList = document.querySelector('.done');

input.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        if(input.value.trim() !== ""){
            addtodo(input.value);
            input.value = "";
        }
    }
});


function addtodo(text){
    const li = document.createElement("li");

    li.innerHTML=`<span>${text}</span> <button class="completebtn">완료</button><hr>`;
    
    const completeBtn = li.querySelector(".completebtn");
    completeBtn.addEventListener("click", completetodo);

    todoList.appendChild(li);
}

function completetodo(event){
    const btn=event.target;
    const li = btn.closest("li");

    doneList.appendChild(li);

    btn.innerText ="삭제";
    btn.onclick = deleteTodo; 
    
    
}

function deleteTodo(event){
    const li = event.target.closest("li");
    li.remove();
}