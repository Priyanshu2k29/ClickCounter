let inc=document.querySelector("#inc")
let dec=document.querySelector("#dec")
let res=document.querySelector("#res")
let show=document.querySelector("#count")
let count=0;
inc.onclick=()=>{show.innerText=++count;}
dec.onclick=()=>{show.innerText=--count;}
res.onclick=()=>{show.innerText=0; count=0;}