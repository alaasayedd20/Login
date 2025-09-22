var logoutBtn = document.getElementById("logout");
var wlcName = document.getElementById("welcome");

var idx = localStorage.getItem("index")
var userName = JSON.parse(localStorage.getItem("localContainer"))[idx].name;
wlcName.innerHTML += userName;

logoutBtn.addEventListener('click', function(){
    window.location = './index.html'

})
