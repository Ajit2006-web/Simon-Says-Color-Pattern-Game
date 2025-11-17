let gameSeq=[];
let userSeq=[];
let colors=["red","green","blue","yellow"]

let start=false;
let level=0;
let highScore=0;

let h2=document.querySelector('h2');
let h3=document.querySelector('h3');
let btns=document.querySelectorAll('.btn');


// start game
document.addEventListener("keypress", function(){
    if(start==false){
        console.log("game started");
        start=true;

        //add functionality to buttons 
        //only when game is on
        for(btn of btns){
            btn.addEventListener('click',btnPress);
        }
        
        levelup();
    }
});


//level up
function levelup(){
    userSeq=[];   //clear user sequence for each new level
    level++;
    h3.innerText=`Level ${level}`;
    
    let rno=Math.floor(Math.random()*4);
    let rclr=colors[rno];
    let rbtn=document.querySelector(`.${rclr}`);

    gameSeq.push(rclr);

    gameFlash(rbtn);
}

//flash button by game
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250)
}

//functionality of button after clicking
function btnPress(){
    let btn=this;
    userFlash(btn);

    let usrclr=btn.getAttribute('id');
    userSeq.push(usrclr);

    check(userSeq.length-1); //check only last element clicked
}


//flash button by user or player
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250)
}

//check last clicked color
function check(idx){
    if(gameSeq[idx]==userSeq[idx]){
        if(idx==gameSeq.length-1){  //if last - levelup
            setTimeout(levelup,500);
        }
    }
    else{
        h3.innerHTML=`OOPS! You Lost, your score is ${level}.<br> Press any key to restart`;
        
        let body=document.querySelector('body');
        body.style.backgroundColor="red";
        setTimeout(function(){
            body.style.backgroundColor="white";
        },250);

        if(level>highScore){
            highScore=level;
            h2.innerText=`High Score : ${highScore}`;
        }
       
        reset();
    }
}

//reset game
function reset(){
    start=false;
    gameSeq=[];
    userSeq=[];
    level=0;

    for(btn of btns){  //remove funtionalities of buttons
        btn.removeEventListener('click', btnPress);
    }
}
