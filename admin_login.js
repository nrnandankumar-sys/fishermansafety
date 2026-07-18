
const ADMIN_USERNAME="admin";
const ADMIN_PASSWORD="admin123";

function adminLogin(){

    const user=document.getElementById("username").value;
    const pass=document.getElementById("password").value;

    if(user===ADMIN_USERNAME && pass===ADMIN_PASSWORD){

    localStorage.setItem("admin","true");

    window.location.href="admin_dashboard.html";

    }
    else{

    alert("Invalid Username or Password");

    }

}