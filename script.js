const body = document.body
let button=document.querySelector("button")
const inter=setInterval(() => {
   const red=Math.floor(Math.random()*256) 
   const green=Math.floor(Math.random()*256) 
   const blue=Math.floor(Math.random()*256) 
   const rgb=`rgb(${red},${green},${blue})`
   body.style.background=rgb
   button.addEventListener("click",()=>{
    clearInterval(inter)
   })
}, 100);