let accounts = [];

const registerForm = document.getElementById("registerForm");
const fullName = document.getElementById("fullName");
const accountNumber = document.getElementById("accountNumber");
const deposit = document.getElementById("deposit");
const accountList = document.getElementById("accountList");
const msg = document.getElementById("message");

registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = fullName.value.trim();
    let acc = accountNumber.value.trim();
    let dep = parseFloat(deposit.value); // Number ahaan u badal

    if (!name || !acc || !dep) {
        msg.textContent = " Buuxi dhammaan meelaha";
        msg.style.color = "red";
        return;
    }

    if (dep < 100) {
        msg.textContent = " Ugu yaraan $100 dhig";
        msg.style.color = "red";
        return;
    }

    if (accounts.some(a => a.accountNumber === acc)) {
        msg.textContent = " Account-kan hore ayuu u jiraa";
        msg.style.color = "red";
        return;
    }

    accounts.push({ fullName: name, accountNumber: acc, balance: dep });

    accountList.innerHTML += `<li>${name} | ${acc} | $${dep}</li>`;
    msg.textContent = " Waa la diiwaangeliyey";
    msg.style.color = "green";

    registerForm.reset();
});