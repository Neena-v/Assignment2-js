function calculate(operation) {
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const display = document.getElementById('display');
    
    let result = 0;

    if (isNaN(n1)) {
        alert("Please enter at least the first number");
        return;
    }
    switch (operation) {
        case 'add':
            result = n1 + n2;
            break;
        case 'subtract':
            result = n1 - n2;
            break;
        case 'multiply':
            result = n1 * n2;
            break;
        case 'divide':
            result = n2 !== 0 ? n1 / n2 : "Error (Div by 0)";
            break;
        case 'square':
            result = n1 * n1; 
            break;
        case 'cube':
            result = n1 * n1 * n1; 
            break;
        default:
            result = 0;
    }
    display.innerText = result;
}