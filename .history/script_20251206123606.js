function submitAmount() {
    const amount = Number(document.getElementById('amount').value);
    if (!isNaN(amount) && amount > 12) {
        alert(`Amount submitted: $${amount}`);
    } else {
        alert('Please enter a valid amount.');
    }

}
function submitCredit() {
    const creditAmount = Number(document.getElementById('credit-amount').value);
    if (!isNaN(creditAmount) && creditAmount > 200) {
        alert(`Credit submitted: $${creditAmount}`);
    } else {
        alert('Please enter MORE THAN 200 credit amount.');
    }
}
function submitDebit() {
    const debitAmount = Number(document.getElementById('debit-amount').value);
    if (!isNaN(debitAmount) && debitAmount > 100) {
        alert(`Debit submitted: $${debitAmount}`);
    } else {
        alert('Please enter more than 100 debit amount.');
    }
}

balance -= debitAmount;
document.getElementById('balance-amount').innerText = `Balance: $${balance}`;
balance += creditAmount;
document.getElementById('balance-amount').innerText = `Balance: $${balance}`;
let balance = 0;
document.getElementById('balance-amount').innerText = `Balance: $${balance}`;
function showBalance() {
    alert(`Current Balance: $${balance}`);
}
document.getElementById('balance-amount').innerText = `Balance: $${balance}`;