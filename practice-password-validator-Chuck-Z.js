const readlineSync = require('readline-sync');
let isValid;

do {
    let password = readlineSync.question("Enter a password: ");
    let longEnough = password.length >= 8;
    let hasUppercase = false;
    for (let char of password) {
        if (char >= 'A' && char <= 'Z') {
            hasUppercase = true;
        }
    }
    
    let hasNumber = false;
    for (let char of password) {
        if (char >= '0' && char <= '9') {
            hasNumber = true;
        }
    }

    isValid = longEnough && hasUppercase && hasNumber;
    
    if (isValid) {
        console.log("Success! Your password meets all requirements.");
    } else {
        console.log("Password does not meet requirements. Try again.");
    }
} 
while (!isValid);
