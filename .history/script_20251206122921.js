function submitAmount() {
    const amount = Number(document.getElementById('amount').value);
    if (!isNaN(amount) && amount > 0) {
        alert(`Amount submitted: $${amount}`);
    } else {
        alert('Please enter a valid amount.');
    }

}
function submitCredit() {
    const creditAmount = Number(document.getElementById('credit-amount').value);
    if (!isNaN(creditAmount) && creditAmount > 0) {
        alert(`Credit submitted: $${creditAmount}`);
    } else {
        alert('Please enter a valid credit amount.');
    }
    
