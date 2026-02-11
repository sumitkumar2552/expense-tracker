let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function save() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function addTransaction() {
    const date = document.getElementById("date").value;
    const desc = document.getElementById("desc").value.trim();
    const category = document.getElementById("category").value;
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if (!date || !desc || !category || !amount) {
        alert("Please fill all fields");
        return;
    }

    transactions.push({
        id: Date.now(),
        date,
        desc,
        category,
        amount,
        type
    });

    save();
    renderTransactions();


    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
}


function renderTransactions() {
    const list = document.getElementById("list");
    const filter = document.getElementById("filter").value;
    list.innerHTML = "";

    let income = 0, expense = 0;

    transactions
        .filter(t => filter === "All" || t.category === filter)
        .forEach(t => {
            const li = document.createElement("li");
            li.className = t.type;

            li.innerHTML = `
                <div>
                    <strong>${t.desc}</strong><br>
                    <small>${t.date} | ${t.category}</small>
                </div>
                <div>
                    ₹${t.amount}
                    <div class="actions">
                        <button data-id="${t.id}">Del</button>
                    </div>
                </div>
            `;


            li.querySelector("button").addEventListener("click", () => {
                deleteTransaction(t.id);
            });


            list.appendChild(li);

            t.type === "income" ? income += t.amount : expense += t.amount;
        });

    document.getElementById("income").innerText = `₹${income}`;
    document.getElementById("expense").innerText = `₹${expense}`;
    document.getElementById("balance").innerText = `₹${income - expense}`;
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    save();
    renderTransactions();
}



renderTransactions();
