var inputEmail = document.getElementById("userEmail");
var inputPass = document.getElementById("userPass");
var loginBtn = document.getElementById("login");
var wrongMsg = document.getElementById("wrongData");
var requiredMsg = document.getElementById("required");




var usersList = [];

if(localStorage.getItem("localContainer") !== null){
    usersList = JSON.parse(localStorage.getItem("localContainer"))
}

var index;
loginBtn.addEventListener('click', function(){
    var userLogin = {
        email: inputEmail.value,
        password:inputPass.value
    }
    if(userLogin.email == "" || userLogin.password == ""){
        requiredMsg.classList.replace("d-none", "d-block")
        wrongMsg.classList.replace( "d-block","d-none")
    }
    else if(validationEmail()){
        if(validationLogin()){
            requiredMsg.classList.replace( "d-block","d-none")
            for(var i = 0; i < usersList.length; i++){
                if(userLogin.email == usersList[i].email){
                    localStorage.setItem("index", i);
                    i=usersList.length;
                }
                
            }
            window.location='./home.html';
        }
        else{
            requiredMsg.classList.replace( "d-block","d-none")
            wrongMsg.classList.replace("d-none", "d-block")

        }
    }
    
})

function validationLogin(){
    var email = inputEmail.value
    var password = inputPass.value
    for(var i = 0; i < usersList.length; i++){
        if(usersList[i].email == email && usersList[i].password == password){
            index = i;
            return true;
        }
    }
    return false;
}


inputEmail.addEventListener('input', function(){
    validationEmail()
})
inputPass.addEventListener('input', function(){
    inputPass.classList.add("is-valid")
})


function validationEmail(){
    var text = inputEmail.value;
    var regex = /[a-z0-9\._%+!$&*=^|~#%'`?{}/\-]+@([a-z0-9\-]+\.){1,}([a-z]{2,16})/;
    if(regex.test(text)){
        inputEmail.classList.add("is-valid");
        inputEmail.classList.remove("is-invalid");
        return true;
    }
    else{
        inputEmail.classList.add("is-invalid");
        inputEmail.classList.remove("is-valid");
        return false;
    }

}


