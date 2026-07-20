let num1 = prompt("Enter First Number");
let num2 = prompt("Enter Second Number");
let operator = prompt("Enter Operator");

if (operator == "+") {
    console.log(Number(num1) + Number (num2));
}
else if (operator == "-") {
    console.log(num1 - num2);
}
else if (operator == "*") {
    console.log(num1 * num2);
}
else if (operator == "/") {
    console.log(num1 / num2);
}
else if (operator == "%") {
    console.log(num1 % num2);
}
else {
    console.log("Invalid Operator");
}