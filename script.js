let form=document.querySelector("form");

let booking=document.querySelector(".booking")

form.addEventListener("submit",function(e){
    e.preventDefault();
    let name=document.getElementById("name").value;
let phone=document.getElementById("phone").value;
let date=document.getElementById("date").value;
let time=document.getElementById("time").value;
let msg=document.getElementById("msg").value;
    const popup=document.createElement("div")
    popup.classList.add("popup");
    popup.innerHTML=` <h1>Your Table booked successfully.</h1>
  <h2>Name:${name}</h2>
  <h2>phone:${phone}</h2>
  <h2>Date:${date}</h2>
  <h2>Time:${time}</h2>
  <h2>Message:${msg}</h2>`
  booking.appendChild(popup);
  popup.addEventListener("click",function(){
    popup.remove();
  })
  form.reset();

})