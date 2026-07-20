let age = prompt("Enter Age");
let day = prompt("Enter Day");

if (age < 12) {
    if (day == "Wednesday") {
        console.log(250);
    }
    else {
        console.log(500);
    }
}
else if (age >= 60) {
    if (day == "Wednesday") {
        console.log(300);
    }
    else {
        console.log(600);
    }
}
else {
    if (day == "Wednesday") {
        console.log(500);
    }
    else {
        console.log(1000);
    }
}