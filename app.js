// ================= REGISTER =================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

registerForm.addEventListener("submit", function (e) {

e.preventDefault();

const name = document.getElementById("name").value;

const age = parseInt(document.getElementById("age").value);

const accountNo = document.getElementById("accountNo").value;

const pin = document.getElementById("pin").value;

const balance = parseFloat(document.getElementById("balance").value);

if (age < 18) {

alert("Age must be 18 or above");

return;

}

let users =

JSON.parse(

localStorage.getItem("users")

)

|| [];

const exists = users.find(

u =>

u.accountNo === accountNo

);

if (exists) {

alert(

"Account Number already exists"

);

return;

}

users.push({

name,

age,

accountNo,

pin,

balance

});

localStorage.setItem(

"users",

JSON.stringify(users)

);

alert(

"Registration Successful"

);

window.location.href =

"login.html";

});

}



// ================= LOGIN =================

const loginForm =

document.getElementById(

"loginForm"

);

if (loginForm) {

loginForm.addEventListener(

"submit",

function (e) {

e.preventDefault();

const accountNo =

document.getElementById(

"accountNo"

).value;

const pin =

document.getElementById(

"pin"

).value;

let users =

JSON.parse(

localStorage.getItem(

"users"

)

)

|| [];

const user =

users.find(

u =>

u.accountNo === accountNo

&&

u.pin === pin

);

if (!user) {

alert(

"Invalid Account Number or PIN"

);

return;

}

localStorage.setItem(

"currentUser",

JSON.stringify(user)

);

window.location.href =

"dashboard.html";

});

}



// ================= DASHBOARD =================

if (

window.location.pathname.includes(

"dashboard.html"

)

) {

const currentUser =

JSON.parse(

localStorage.getItem(

"currentUser"

)

);

if (!currentUser) {

window.location.href =

"login.html";

}



document.getElementById(

"welcome"

).innerText =

"Welcome " +

currentUser.name;



document.getElementById(

"balance"

).innerText =

currentUser.balance;



// ================= DEPOSIT =================

document.getElementById(

"depositBtn"

).onclick = function () {

let amount = Number(

prompt(

"Enter Amount"

)

);

if (

amount > 0

) {

currentUser.balance += amount;

saveUser();

alert(

"Deposit Successful"

);

}

};



// ================= WITHDRAW =================

document.getElementById(

"withdrawBtn"

).onclick = function () {

let amount = Number(

prompt(

"Enter Amount"

)

);

if (

amount <= 0

) {

return;

}

if (

amount >

currentUser.balance

) {

alert(

"Insufficient Balance"

);

return;

}

currentUser.balance -= amount;

saveUser();

alert(

"Withdraw Successful"

);

};



// ================= TRANSFER MONEY =================

document.getElementById(

"transferBtn"

).onclick = function () {

const receiverAccount =

prompt(

"Enter Receiver Account Number"

);

if (

!receiverAccount

) {

return;

}

if (

receiverAccount ===

currentUser.accountNo

) {

alert(

"You cannot transfer to your own account"

);

return;

}

let amount = Number(

prompt(

"Enter Amount"

)

);

if (

amount <= 0

) {

return;

}

if (

amount >

currentUser.balance

) {

alert(

"Insufficient Balance"

);

return;

}

let users =

JSON.parse(

localStorage.getItem(

"users"

)

);

const receiver =

users.find(

u =>

u.accountNo ===

receiverAccount

);

if (

!receiver

) {

alert(

"Receiver Account Not Found"

);

return;

}

currentUser.balance -= amount;

receiver.balance += amount;



let senderIndex =

users.findIndex(

u =>

u.accountNo ===

currentUser.accountNo

);

let receiverIndex =

users.findIndex(

u =>

u.accountNo ===

receiver.accountNo

);

users[senderIndex] =

currentUser;

users[receiverIndex] =

receiver;

localStorage.setItem(

"users",

JSON.stringify(

users

)

);

localStorage.setItem(

"currentUser",

JSON.stringify(

currentUser

)

);

document.getElementById(

"balance"

).innerText =

currentUser.balance;

alert(

"Transfer Successful"

);

};



// ================= MINI STATEMENT =================

document.getElementById(

"statementBtn"

).onclick = function () {

document.getElementById(

"output"

).innerHTML =

`

<h3>

 Mini Statement

</h3>

<p>

 Feature Coming Soon

</p>

`;

};



// ================= PROFILE =================

document.getElementById(

"profileBtn"

).onclick = function () {

document.getElementById(

"output"

).innerHTML =

`

<h3>

👤 Profile

</h3>

<p>

<strong>

Name :

</strong>

${currentUser.name}

</p>

<p>

<strong>

Age :

</strong>

${currentUser.age}

</p>

<p>

<strong>

Account No :

</strong>

${currentUser.accountNo}

</p>

`;

};



// ================= LOGOUT =================

document.getElementById(

"logoutBtn"

).onclick = function () {

localStorage.removeItem(

"currentUser"

);

window.location.href =

"index.html";

};



// ================= SAVE USER =================

function saveUser() {

let users =

JSON.parse(

localStorage.getItem(

"users"

)

);

let index =

users.findIndex(

u =>

u.accountNo ===

currentUser.accountNo

);

users[index] =

currentUser;

localStorage.setItem(

"users",

JSON.stringify(

users

)

);

localStorage.setItem(

"currentUser",

JSON.stringify(

currentUser

)

);

document.getElementById(

"balance"

).innerText =

currentUser.balance;

}

}