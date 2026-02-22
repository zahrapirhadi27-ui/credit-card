const btn1El =document.getElementById("btn1");
const showEl = document.getElementById("show");
const btn2El = document.getElementById("btn2");
const backdropEl = document.getElementById("backdrop");




btn1El.addEventListener("click",()=>{
  showEl.classList.add("!flex");
  showEl.classList.remove("!hidden");
  
});


btn2El.addEventListener("click",()=>{
  showEl.classList.add("!hidden"); 
});

document.addEventListener("keydown",(e)=>{
  if(e.key === "Escape") {
     showEl.classList.add("!hidden"); 
  }
});


