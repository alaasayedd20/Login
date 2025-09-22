var inputName = document.getElementById("userName");
var inputEmail = document.getElementById("userEmail");
var inputPass = document.getElementById("userPass");
var signupBtn = document.getElementById("signup");
var wrongMsg = document.getElementById("wrongData");
var rightMsg = document.getElementById("rightData");
var requiredMsg = document.getElementById("required");


var usersList = [];
if(localStorage.getItem("localContainer")!==null){
    usersList = JSON.parse(localStorage.getItem("localContainer"));
}

signupBtn.addEventListener('click', function(){
    var userInfo = {
        name: inputName.value,
        email: inputEmail.value,
        password: inputPass.value
    }
    if(userInfo.name == "" || userInfo.email == "" || userInfo.password == ""){
        requiredMsg.classList.replace("d-none", "d-block")
        wrongMsg.classList.replace( "d-block","d-none")
        rightMsg.classList.replace("d-block","d-none");
    }
    else if(validationName() && validationEmail()){
        if(validation()){
            usersList.push(userInfo);
            localStorage.setItem("localContainer", JSON.stringify(usersList));
            requiredMsg.classList.replace("d-block","d-none")
            wrongMsg.classList.replace( "d-block","d-none")
            rightMsg.classList.replace("d-none", "d-block");
        }
        else{
            requiredMsg.classList.replace("d-block","d-none")
        rightMsg.classList.replace( "d-block", "d-none");
        wrongMsg.classList.replace("d-none", "d-block")
        }
    }
})

function validation(){
    var email = inputEmail.value
    for(var i = 0; i < usersList.length; i++){
        if(usersList[i].email == email){
            return false;
        }
    }
    return true;
}

inputName.addEventListener('input', function(){
    validationName()
})
inputEmail.addEventListener('input', function(){
    validationEmail()
})
inputPass.addEventListener('input', function(){
    inputPass.classList.add("is-valid")
})

function validationName(){
    var text = inputName.value;
    var regex = /^[A-Z][a-z]{3,8}$/;
    var validName = document.getElementById("msgValidationName");
    if(regex.test(text)){
        inputName.classList.add("is-valid");
        inputName.classList.remove("is-invalid");
        validName.classList.add("d-none");
        return true;
    }
    else{
        inputName.classList.add("is-invalid");
        inputName.classList.remove("is-valid");
        validName.classList.remove("d-none");
        return false;
    }

}
function validationEmail(){
    var text = inputEmail.value;
    var regex = /[a-z0-9\._%+!$&*=^|~#%'`?{}/\-]+@([a-z0-9\-]+\.){1,}([a-z]{2,16})/;
    var validEmail = document.getElementById("msgValidationEmail");
    if(regex.test(text)){
        inputEmail.classList.add("is-valid");
        inputEmail.classList.remove("is-invalid");
        validEmail.classList.add("d-none");
        return true;
    }
    else{
        inputEmail.classList.add("is-invalid");
        inputEmail.classList.remove("is-valid");
        validEmail.classList.remove("d-none");
        return false;
    }

}
