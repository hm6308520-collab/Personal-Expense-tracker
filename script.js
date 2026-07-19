let total = 0;

function addExpense(){

    let name = document.getElementById("expenseName").value;
    let amount = Number(document.getElementById("expenseAmount").value);

    if(name === "" || amount <= 0){
        alert("Please enter valid expense.");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${name} - Rs ${amount}
        <button class="deleteBtn" onclick="deleteExpense(this, ${amount})">
            Delete
        </button>
    `;

    document.getElementById("expenseList").appendChild(li);

    total += amount;
    document.getElementById("total").innerText = total;

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
}

function deleteExpense(button, amount){

    button.parentElement.remove();

    total -= amount;

    document.getElementById("total").innerText = total;
}