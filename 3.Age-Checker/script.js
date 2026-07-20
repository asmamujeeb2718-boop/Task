let age = prompt ("Enter Your Age")

if(age < 0 || age > 120){
    console.log("Invalid Age"); 
}
else if (age <= 3){
    console.log("Baby");
}
else if(age <= 12){
    console.log("Child");
}
else if (age <= 19){
    console.log("Teenager");
}
else if (age <= 40){
    console.log("Adult");
}
else if (age <= 60){
    console.log("Middle Age");
}
else{
    console.log("Senior Citizen");
    
}
