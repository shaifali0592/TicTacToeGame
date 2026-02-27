let squares = document.querySelectorAll(".square");
let msg = document.querySelector(".msg");
let msgcontainer = document.querySelector(".msg-container");
let xtern = true;
let reset = document.querySelector(".reset-button");
let newgame = document.querySelector(".new-game");

const showwinner = (val1)=>{
msg.innerText = `Winner is ${val1}`;
msgcontainer.classList.remove("hide");
}

const disabledsquare =()=>{
for(let square of squares){
    square.disabled = true;
    
}
}

const resetgame =()=>{
    for(let square of squares){
        square.innerText = "";
         square.disabled = false;
    }
    msgcontainer.classList.add("hide");
}

const checkwinner = () => {
    let winnerlogic = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ]
    for (let logic of winnerlogic) {
        let val1 = squares[logic[0]].innerText;
       let val2 = squares[logic[1]].innerText;
        let val3 = squares[logic[2]].innerText;
        if (val1 != "" && val2 != "" && val3 != "") {
            if (val1 === val2 && val1 === val3) {
               showwinner(val1);
               disabledsquare();
            }
        }

    }
}

for (let square of squares) {
    square.addEventListener("click", () => {
        if (square.innerText == "") {
            square.innerText = xtern ? "X" : "0";

        }
        xtern = !xtern;
         checkwinner();
    })
   
}



reset.addEventListener("click", resetgame)
newgame.addEventListener("click", resetgame)