const usernameEl = document.getElementById("username");
const emailEl = document.getElementById("email");
const balanceEl = document.getElementById("balance");
const transactionList = document.getElementById("transaction-list");

// Fetch user data
fetch("https://dummyjson.com/users/1")
    .then(res => res.json())
    .then(user => {
        usernameEl.textContent = `${user.firstName} ${user.lastName}`;
        emailEl.textContent = user.email;
    });

// Mock balance
let balance = 25000;
balanceEl.textContent = `₹ ${balance.toLocaleString()}`;

// Fetch mock transactions
fetch("https://dummyjson.com/products?limit=5")
    .then(res => res.json())
    .then(data => {
        data.products.forEach(product => {
            const li = document.createElement("li");

            const amount = Math.floor(Math.random() * 5000) + 500;
            const isCredit = Math.random() > 0.5;

            li.innerHTML = `
                <span>${product.title}</span>
                <span class="amount ${isCredit ? "credit" : "debit"}">
                    ${isCredit ? "+" : "-"} ₹${amount}
                </span>
            `;

            transactionList.appendChild(li);
        });
    });
