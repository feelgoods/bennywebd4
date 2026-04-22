/*

    Project 4
    Name: Benny March
    Date: 4/20/26
    Description: Website about myself and services I provide. JS

*/

document.getElementById("contactForm").addEventListener("submit", function(e) {

    let valid = true;

    let name = document.getElementById("name");
    let phone = document.getElementById("phone");
    let email = document.getElementById("email");

    let nameError = document.getElementById("nameError");
    let phoneError = document.getElementById("phoneError");
    let emailError = document.getElementById("emailError");

    // hide all errors first
    nameError.style.display = "none";
    phoneError.style.display = "none";
    emailError.style.display = "none";

    let firstInvalid = null;

    // name validation
    if (name.value.trim() === "") {
        nameError.style.display = "inline";
        valid = false;
        if (!firstInvalid) firstInvalid = name;
    }

    // phone validation (10 digits)
    let phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone.value)) {
        phoneError.style.display = "inline";
        valid = false;
        if (!firstInvalid) firstInvalid = phone;
    }

    // email validation
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        emailError.style.display = "inline";
        valid = false;
        if (!firstInvalid) firstInvalid = email;
    }

    if (firstInvalid) {
        firstInvalid.focus();
        firstInvalid.select();
    }

    if (!valid) {
        e.preventDefault();
    }
});