
document.getElementById("dob").max =
    new Date().toISOString().split("T")[0];

function validateForm() {

    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let email = document.getElementById("email").value;
    let contact = document.getElementById("contact").value;
    let gender = document.getElementById("gender").value;
    let dob = document.getElementById("dob").value;

    let error = document.getElementById("errorMsg");
    let success = document.getElementById("successMsg");

    error.innerText = "";
    success.innerText = "";

    if (!/^[A-Za-z]+$/.test(fname)) {
        error.innerText = "First name must contain only letters";
        return;
    }
    if (!/^[A-Za-z]+$/.test(lname)) {
        error.innerText = "Last name must contain only letters";
        return;
    }
    if (!email.includes("@")) {
        error.innerText = "Enter a valid email";
        return;
    }
    if (contact.length !== 10 || isNaN(contact)) {
        error.innerText = "Contact must be 10 digits";
        return;
    }

    if (dob === "") {
        error.innerText = "Please select date of birth";
        return;
    }

    success.innerText = "Registration Successful!";
}
