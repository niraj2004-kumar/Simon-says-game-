let gameseq=[];
let userseq=[];
let started=false;
let level=0;
let kids=["pink","sky","orange","blue"];


document.addEventListener("keydown",function(){
   let h3=document.querySelector("h3");
  if (!started) {         
    started = true;
    h3.innerText = "Level 0";
    levelup();            
  }
});

function levelup(){
    
    userseq=[];
    let h3=document.querySelector("h3");
    level++;
    h3.innerText=`level ${level}`;
    let randomidx=Math.floor(Math.random()*kids.length);
    let randomcolor=kids[randomidx];
    let randomkid=document.querySelector(`#${randomcolor}`)
    kidflash(randomkid);
    // console.log (randomkid);
    gameseq.push(randomcolor);
    console.log (gameseq);
  
}

function kidflash(kid){
    kid.classList.add("flash");
    setTimeout(function(){
        kid.classList.remove("flash");
    },250)
}


function userflash(kid){
    kid.classList.add("userflash");
    setTimeout(function(){
        kid.classList.remove("userflash");
    },250)
}



function checkans(idx) {
    let h3 = document.querySelector("h3");
    let index = userseq.length - 1; 

    if (userseq[index] === gameseq[index]) {
        console.log("correct so far");
      
        if (userseq.length === gameseq.length) {
            setTimeout(levelup, 1000); 
            
        }
    } else {
        h3.innerHTML = `Game over your score is <b>${level} </b> <br>press any key to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },100)
       reset();
    }
}
function kidpress(){
    let btn=this;
   kidflash(btn);

   usercolor=btn.getAttribute("id");
   console.log (usercolor);
   userseq.push(usercolor);
   console.log (userseq);

   checkans(userseq.length-1);
}

function usepress(){
    let btn = this;
    userflash(btn);   
}

let allkids=document.querySelectorAll(".kid");
for (let kid of allkids){
    kid.addEventListener("click",kidpress)
}

function reset (){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
    document.querySelector("h3").innerText = "Press any key to start";
}