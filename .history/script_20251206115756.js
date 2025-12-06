function submitDebit() {
    const debitInput = document.getElementById('debit-amount');
    const debitValue = parseFloat(debitInput.value);    
    if(
        isNaN(debitValue) || debitValue <= 0
    ) {
        alert('Please enter a valid debit amount.');
        return;
    }   
    alert(`Debit of $${debitValue.toFixed(2)} submitted successfully!`      

    )
    else {
        alert('Please enter a valid debit amount.');
    }   
    
}

