function submitDebit() {
    const debitInput = document.getElementById('debit-amount');
    const debitValue = parseFloat(debitInput.value);    
    if(
        isNaN(debitValue) || debitValue <= 0
    )
}

