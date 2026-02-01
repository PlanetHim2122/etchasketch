// fill etch a sketch grid with squares
//we want 16 squares on each side 
// what are dimensions of each square?
// how do we fill the grid with squares?

let squaresperSide = 16;

const container = document.querySelector(".container");

//const squareSize = 960 / squaresperSide;
//container.appendChild(newSquare)
//container.appendChild(newSquare2)
//container.appendChild(newSquare3)

/*for(let i=0; i<squaresperSide*squaresperSide;i++){
    const newSquare = document.createElement("div");
    newSquare.style.width = `${squareSize}px`;
    newSquare.style.height = `${squareSize}px`;
    newSquare.style.backgroundColor = "blue";

    newSquare.addEventListener("mouseover", function addOpacity(){
        newSquare.style.opacity = "0.0";
    });
    container.appendChild(newSquare)
}*/
function clearGrid(){
    container.innerHTML = "";
    const squareSize = 960 / squaresperSide;

for(let i=0; i<squaresperSide*squaresperSide;i++){
    const newSquare = document.createElement("div");
    newSquare.style.width = `${squareSize}px`;
    newSquare.style.height = `${squareSize}px`;
    newSquare.style.backgroundColor = "#85FF00";

    newSquare.addEventListener("mouseover", function addOpacity(){
        newSquare.style.opacity = 0.2;
    });
    container.appendChild(newSquare)
}
}
function changeSquaresgrid(){
    const newNumSquaresString = prompt("enter new number of squares per side");
    const newNumSquares = Number(newNumSquaresString);
    console.log(newNumSquares);
    console.log(typeof newNumSquares)

    if(!isNaN(newNumSquares) && newNumSquares> 0 && newNumSquares <=100){
        squaresperSide = newNumSquares;
        clearGrid();
    }
    
}
clearGrid();
const resetButton = document.querySelector("#clearButton");
resetButton.addEventListener("click", clearGrid);

const changeSquaresButton = document.querySelector("#changesquares");
changeSquaresButton.addEventListener("click", changeSquaresgrid);


