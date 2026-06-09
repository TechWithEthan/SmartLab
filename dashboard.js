const username = localStorage.getItem("username");
const role = localStorage.getItem("role");

if(!username){

    window.location.href = "/login.html";
}

document.getElementById("welcome").innerText =
    "Welcome " + username;

document.getElementById("role").innerText =
    "Role: " + role;

function logout(){

    localStorage.clear();

    window.location.href = "/login.html";
}