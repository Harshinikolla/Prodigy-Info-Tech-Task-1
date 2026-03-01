function register()
{

let u=document.getElementById("regUser").value;

let p=document.getElementById("regPass").value;

if(u=="" || p=="")
{
alert("Fill all fields");
return;
}

localStorage.setItem("username",u);

localStorage.setItem("password",p);

alert("Registered Successfully");

showLogin();

}



function login()
{

let u=document.getElementById("loginUser").value;

let p=document.getElementById("loginPass").value;

let su=localStorage.getItem("username");

let sp=localStorage.getItem("password");

if(u==su && p==sp)
{

localStorage.setItem("login",true);

document.getElementById("loginBox").classList.add("hidden");

document.getElementById("dashboard").classList.remove("hidden");

}

else
{

alert("Invalid Login");

}

}



function logout()
{

localStorage.removeItem("login");

document.getElementById("dashboard").classList.add("hidden");

document.getElementById("loginBox").classList.remove("hidden");

}



function showLogin()
{

document.getElementById("registerBox").classList.add("hidden");

document.getElementById("loginBox").classList.remove("hidden");

}



function showRegister()
{

document.getElementById("loginBox").classList.add("hidden");

document.getElementById("registerBox").classList.remove("hidden");

}


