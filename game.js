let gameSeq=[];
letuserSeq=[];
let btns=["yellow","red","purple","green"];
let started = false;
let level=0;
let h2= document.querySelector("h2");
document.addEventListener("keypress", function () {
    console.log("game started");
    if(started==false){
        console.log("game is started");
        started=true;
        levelUp();
    }
});
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}
function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
let randIdx= Math.floor(Math.random()*3);
let randColor=btns[randIdx];
let randbtn=document.querySelector(`.${randColour}`);
console.log(randIdx);
console.log(randColor);
console.log(randBtn);
gameSeq.push(randColor);
console.log(gameSeq);
gameFlash(randBtn);
} 
function checkAns(){
    //console.log("current level:",level);
    let idx=level-1;
    if(userSeq[idx]===gameSeq[idx]){
     if(userSeq.length==gameSeq.length){
        setTimeout(levelUp,1000);
     }   

    }else{
        h2.innerHtml=`game over! your score was <b> $ {level} </b> press any key to start.`;
    resizeTo();
}
}
function btnPress() {
    let btn=this;
   btnFlash(btn);
   userColor=btn.getAtrribute("id");
console.log(userColor);
checkAns(userSeq.length-1);
}
let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress );
    }
    function reset (){
        started = false;
        gameSeq=[];
        userSeq=[];
        level =0;
    }