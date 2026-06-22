async function getUser(){

const response = await fetch("https://randomuser.me/api/");

const data = await response.json();

const user = data.results[0];

document.getElementById("photo").src = user.picture.large;

document.getElementById("name").innerText =
user.name.first + " " + user.name.last;

document.getElementById("email").innerText =
"Email: " + user.email;

document.getElementById("phone").innerText =
"Phone: " + user.phone;

document.getElementById("country").innerText =
"Country: " + user.location.country;

}

getUser();