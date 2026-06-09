function addMessage(){

let msg=document.getElementById("msg").value;

if(msg.trim()===""){
alert("請輸入內容");
return;
}

let messages=
JSON.parse(localStorage.getItem("messages"))||[];

messages.push(msg);

localStorage.setItem(
"messages",
JSON.stringify(messages)
);

showMessages();

document.getElementById("msg").value="";
}

function showMessages(){

let messages=
JSON.parse(localStorage.getItem("messages"))||[];

let list=
document.getElementById("messageList");

list.innerHTML="";

messages.forEach(m=>{

let div=document.createElement("div");

div.className="card";

div.innerHTML="💬 "+m;

list.appendChild(div);

});
}

showMessages();