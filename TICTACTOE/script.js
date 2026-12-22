let boxes =  document.querySelectorAll(".box");
let reset = document.querySelector("#reset-btn");
let newGamebtn= document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnO = true; 
let count=0;

const winPatterns = [
    [0, 1, 2],
    [0, 3,6],
    [0, 4, 8],
    [1, 4,7],
    [2,5,8],
    [2, 4,6],
    [3, 4, 5],
    [6,7,8],
];
const resetGame =()=>{
    turnO=true;
    enableBoxes();
    msgContainer.classList.add("hide");
    count =0;
};

const gameDraw =()=> {
    msg.innerText = "Game was a Draw";
    msgContainer.classList.remove("hide");
    disableBox();

}

const enableBoxes = ()=> {
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

boxes.forEach((box) =>{
    box.addEventListener("click",()=>{
        
        if(turnO){
            box.innerText = "O";
            turnO=false;
        }else{
            box.innerText= "X";
            turnO=true;
        }
        box.disabled = true;
        
        
        count++;
        let isWinner = checkWinner();
        if(count === 9  && !isWinner){
            gameDraw();
        }
    });
});

const showWinner=(winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBox();
};
const disableBox =()=>{
    boxes.forEach((box) => {
    box.disabled = true;
});
}


const checkWinner = () =>{
    for(let pattern of winPatterns){
        let val1 = boxes[pattern[0]].innerText;
        let val2 = boxes[pattern[1]].innerText;
        let val3 = boxes[pattern[2]].innerText;

        if(val1 != "" && val2 != "" && val3 != ""){
           if (val1 === val2 && val2 === val3) {
                
                showWinner(val1);
                return true;
            }
        }
    }
    return false;
};

newGamebtn.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);
