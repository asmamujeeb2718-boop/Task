let amount = prompt("Enter Amount");

if (amount >= 5000) {
    console.log(amount - (amount * 20 / 100));
}
else if (amount >= 3000) {
    console.log(amount - (amount * 15 / 100));
}
else if (amount >= 1000) {
    console.log(amount - (amount * 10 / 100));
}
else {
    console.log(amount);
}