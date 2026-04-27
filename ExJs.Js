function validate(e){
    const pass = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const msgBox = document.getElementById("confirmPassword").value;
}
let message = '';
if(email===''){
    message = 'Please Enter Your Email.';
    msgBox.style.color = 'red';
}
else if(pass === ''){
    message = 'Please Enter Your Password.';
    msgBox.style.color = 'red';
}
else if(age === ''){
    message = 'Please Enter Your Age.';
    msgBox.style.color = 'red';
}
else {
    message = 'Good Job....Login Successfull.';
    msgBox.style.color = 'green';
}
msgBox.innerHTML = message;


document.getElementById("loginform").onsubmit = function() {
    validate();
};
document.getElementById("email").oninput = function() {
    validate();
};
document.getElementById("password").oninput = function() {
    validate();
};
document.getElementById("age").oninput = function() {
    validate();
};
