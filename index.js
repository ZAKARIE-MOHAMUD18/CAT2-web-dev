document.getElementById("admissionForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let kcse = document.getElementById("kcse").value.trim();

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let phonePattern = /^07\d{8}$/;
    let kcsePattern = /^[0-9]{11}$/;

    if(name==""){
        alert("Please enter your full name.");
        return;
    }

    if(!emailPattern.test(email)){
        alert("Invalid email address.");
        return;
    }

    if(!phonePattern.test(phone)){
        alert("Phone number must start with 07 and contain 10 digits.");
        return;
    }

    if(!kcsePattern.test(kcse)){
        alert("KCSE Index Number must contain 11 digits.");
        return;
    }

    // Generate Reference Number
    let ref = "KCA" + Math.floor(Math.random()*1000000);

    document.getElementById("message").innerHTML =
    "Application Submitted Successfully!<br><br>" +
    "Application Reference Number: <strong>" + ref + "</strong>";

    document.getElementById("admissionForm").reset();

});