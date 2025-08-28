let p1 = [];
let p2 = [];
let p1win=0;
let p2win=0;
let tac = [[],[],[]];
let chance=1;
let btns = document.querySelectorAll(".btn");
let box = document.querySelectorAll(".smbox");
let h2 = document.querySelectorAll(".main h2");
let h2Chance = document.querySelector(".PlayerName");
h2Chance.innerText=`Player ${chance} move`;
let spans = document.querySelectorAll("div span");
let Guide = document.querySelector(".Instruct");
let p1score = document.querySelector(".ply1");
let p2score = document.querySelector(".ply2");
let Win = [[1,3,2],[4,5,6],[7,8,9],[1,4,7],[2,5,8],[3,6,9],[1,5,9],[3,5,7]];
console.log("h2",h2);
let displayGuide=0;
let resetbtn = document.querySelector(".rebtn");
resetbtn.addEventListener("click",resetbutton);
let totalmatches=0
let totalDraws = 0
let tmatch = document.querySelector(".tmatch");
let tdraws = document.querySelector(".tdraws");
let player1 = document.querySelector("#p1score");
let player2 = document.querySelector("#p2score");
for (btn of btns){
    btn.addEventListener("click",btnPress);
    btn.addEventListener("mouseenter", showXO);
    btn.addEventListener("mouseleave", leaveXO);
}


function showXO(event) {
    if(chance!=-1){
        let btn = event.currentTarget;
        let ids = Number(btn.getAttribute("id"));
        let xo = spans[ids-1];
        let h2xo =h2[ids-1];
        if (xo.innerText === "" && h2xo.innerText==="" &&chance === 1) {
            if(displayGuide!=0){
                Guide.innerText="Click the box to continue the game";
            }
            xo.classList.add("Hoverx");
            xo.innerText = "X";
        } else if (xo.innerText === "" && h2xo.innerText==="" && chance === 2) {
            if(displayGuide!=0){
                Guide.innerText="Click the box to continue the game";
            }
            xo.classList.add("Hovero");
            xo.innerText = "O";
        }
    }
}

function leaveXO(event) {
    if(chance!=-1){
        let btn = event.currentTarget;
        let ids = Number(btn.getAttribute("id"));
        let xo = spans[ids-1];
        let h2xo =h2[ids-1];
        if (xo.innerText === "X" && h2xo.innerText==="" &&chance === 1) {
            xo.classList.remove("Hoverx");
            xo.innerText = "";
        } else if (xo.innerText === "O" && h2xo.innerText==="" && chance === 2) {
            xo.classList.remove("Hovero");
            xo.innerText = "";
        }
    }

}

function btnPress(event){
    let btn = this;
    let cbtn =Number(btn.getAttribute("id"));
    displayGuide=1;
    if(chance===1){
        if((h2[cbtn-1].innerText)===""){
            chance=2;
            spans[cbtn-1].innerText=""; 
            spans[cbtn-1].classList.remove("Hoverx");
            h2[cbtn-1].innerText = "X";
            h2[cbtn-1].classList.add("Optionx");
            h2[cbtn-1].classList.remove("Optiono");
            console.log("Button was pressed");
            h2Chance.innerText=`Player ${chance} move`;
            p1.push(cbtn);
            checkAns(p1,1);

        }
        else{
            Guide.innerText="Press another button !!";
        }
    }
    else if(chance===2){
        if((h2[cbtn-1].innerText)===""){
            chance=1;
            spans[cbtn-1].innerText="";
            spans[cbtn-1].classList.remove("Hovero");
            h2[cbtn-1].innerText = "O";
            h2[cbtn-1].classList.add("Optiono");
            h2[cbtn-1].classList.remove("Optionx");
            console.log("Button was pressed");
            h2Chance.innerText=`Player ${chance} move`;
            p2.push(cbtn);
            checkAns(p2,2);

        }
        else{
            Guide.innerText="Press another button !!";
        }

    }
    else{
        console.log("Game was end !! press any key to start.");
    }
}


let pwon=0;
let drawcase=0;
let draw=0;



function checkAns(player12,no){
    for (let winCondition of Win) {
        if (winCondition.every(pos => player12.includes(pos))) {
            h2Chance.innerText = `Congratulations player ${no} has won!!`;
            if(no===1){
                p1win=p1win+1;
            }
            else if(no===2){
                p2win=p2win+1;
            }
            chance = -1;
            h2Chance.append("    Press any key to restart");
            Guide.innerText="Game End"
            totalmatches=totalmatches+1;
            Guide.classList.add("GuideColor");
            p1score.innerText=`Player 1 - X \xa0\xa0\xa0\xa0  score : ${p1win}`;
            p2score.innerText=`Player 2 - O \xa0\xa0\xa0\xa0  score : ${p2win}`;
            UpdateScoreBoard();
            return;
        }
    }
    if(p1.length===5){
        console.log("lenght",p1.length);
        h2Chance.innerText="Draw   ";
        totalmatches=totalmatches+1;
        totalDraws=totalDraws+1;
        h2Chance.append("Press any key to restart");
        chance = -1;
        Guide.innerText="Game End"
        Guide.classList.add("GuideColor");
        UpdateScoreBoard();
        }
            
    }

    
document.addEventListener("keypress",reset);
function reset(){
    if(chance==-1){
        p1=[];
        p2=[];
        for(let i=0;i<=8;i++){
            h2[i].innerText="";
            spans[i].innerText="";
        }
        chance=1;
        h2Chance.innerText=`Player ${chance} move`;
        Guide.classList.remove("GuideColor");
        Guide.innerText = "Click the box to start the Game";
        UpdateScoreBoard();
    }
}

function resetbutton(){
    p1=[];
    p2=[];
    for(let i=0;i<=8;i++){
        h2[i].innerText="";
        spans[i].innerText="";
    }
    chance=1;
    h2Chance.innerText=`Player ${chance} move`;
    Guide.classList.remove("GuideColor");
    Guide.innerText = "Click the box to start the Game";
    UpdateScoreBoard();
    

}
function UpdateScoreBoard(){
    tmatch.innerText=`TOTAL MATCHES PLAYED -  \xa0${totalmatches}`;
    tdraws.innerText=`Total Draws - \xa0${totalDraws}`;
    player1.innerText = `Player 1 score - \xa0${p1win} / ${totalmatches}`;
    player2.innerText = `Player 2 score -\xa0\xa0${p2win} / ${totalmatches}`;

}

















