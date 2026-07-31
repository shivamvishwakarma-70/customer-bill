function generateBill() {

    let name = document.getElementById("name").value;
    let id = document.getElementById("id").value;
    let mobile = document.getElementById("mobile").value;
    let address = document.getElementById("address").value;

    let amount = parseFloat(document.getElementById("amount").value) || 0;
    let tax = parseFloat(document.getElementById("tax").value) || 0;

    let total = amount + tax;

    document.getElementById("result").innerHTML = `
        <h3>💧 Water Bill</h3>
        <hr>
        <p><b>Customer Name:</b> ${name}</p>
        <p><b>Customer ID:</b> ${id}</p>
        <p><b>Mobile:</b> ${mobile}</p>
        <p><b>Address:</b> ${address}</p>
        <p><b>Bill Amount:</b> ₹${amount.toFixed(2)}</p>
        <p><b>Water Tax:</b> ₹${tax.toFixed(2)}</p>
        <h2>Total Bill: ₹${total.toFixed(2)}</h2>
    `;
}

function calculate(operator) {

    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("calcResult").innerHTML =
            "Please enter both numbers.";
        return;
    }

    let result;

    switch (operator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = (num2 !== 0) ? (num1 / num2) : "Cannot divide by zero";
            break;
    }

    document.getElementById("calcResult").innerHTML =
        "Result: " + result;
}