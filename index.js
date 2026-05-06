let grid = document.querySelector("#grid");
let num_container = document.querySelector("#numbers-container");
let errors_container = document.querySelector("#errors");
let resetBtn = document.querySelector("#reset");
let numSelected = null;
let tileSelected = null;
let errors = 0;
const puzzle = [
    ["5", "3", "-", "-", "7", "-", "-", "-", "-"],
    ["6", "-", "-", "1", "9", "5", "-", "-", "-"],
    ["-", "9", "8", "-", "-", "-", "-", "6", "-"],
    ["8", "-", "-", "-", "6", "-", "-", "-", "3"],
    ["4", "-", "-", "8", "-", "3", "-", "-", "1"],
    ["7", "-", "-", "-", "2", "-", "-", "-", "6"],
    ["-", "6", "-", "-", "-", "-", "2", "8", "-"],
    ["-", "-", "-", "4", "1", "9", "-", "-", "5"],
    ["-", "-", "-", "-", "8", "-", "-", "7", "9"],
];

const solution = [
    ["5", "3", "4", "6", "7", "8", "9", "1", "2"],
    ["6", "7", "2", "1", "9", "5", "3", "4", "8"],
    ["1", "9", "8", "3", "4", "2", "5", "6", "7"],
    ["8", "5", "9", "7", "6", "1", "4", "2", "3"],
    ["4", "2", "6", "8", "5", "3", "7", "9", "1"],
    ["7", "1", "3", "9", "2", "4", "8", "5", "6"],
    ["9", "6", "1", "5", "3", "7", "2", "8", "4"],
    ["2", "8", "7", "4", "1", "9", "6", "3", "5"],
    ["3", "4", "5", "2", "8", "6", "1", "7", "9"],
];
window.onload = function () {
    setGame();
};
resetBtn.addEventListener("click", handlResetBtn);

function showError() {
    errors_container.innerText = errors;
}
function setGame() {
    showError();
    //set Digits in  numbers one
    for (let i = 1; i <= 9; i++) {
        //<div id=number> 1 </div>
        let div = document.createElement("div");
        div.classList.add("number");
        div.innerText = i;
        div.id = i;
        div.addEventListener("click", handleNumSelected);
        num_container.append(div);
        if (numSelected === null) {
            numSelected = div;
            numSelected.classList.add("num-selected");
        }
    }

    //set boxes in grid
    setBoxesInGrid();
}
function handleNumSelected() {
    if (numSelected != null) {
        numSelected.classList.remove("num-selected");
    }
    numSelected = this;
    numSelected.classList.add("num-selected");
}

function handleTileSelect() {
    if (numSelected) {
        if (this.classList.contains("puzzle-tile")) return;
        //condition check
        let id = this.id.split("-");
        let row = id[0] - 1;
        let column = id[1] - 1;
        if (numSelected.id == solution[row][column]) {
            this.innerText = numSelected.id;
        } else {
            errors++;
            showError();
        }
    } else {
        alert(
            "Please select a number from the below bozes to put in puzzle,Enjoy Your Game!!!!",
        );
    }
}
function setBoxesInGrid() {
    for (let i = 1; i <= 9; i++) {
        for (let j = 1; j <= 9; j++) {
            //let <div id="row-col"> number</div>
            let div = document.createElement("div");
            let id = i.toString() + "-" + j.toString();
            if(i==3 || i==6)
            {
                div.classList.add("bottom-border")
            }
            if (j==3 || j==6)
            {
                div.classList.add("right-border")
            }
            let val = puzzle[i - 1][j - 1];
            if (val !== "-") {
                div.innerText = puzzle[i - 1][j - 1];
                div.classList.add("puzzle-tile");
            }
            div.id = id;
            div.classList.add("tile");
            div.addEventListener("click", handleTileSelect);
            grid.append(div);
        }
    }
}
function handlResetBtn() {
    errors = 0;
    showError();
    grid.innerHTML = "";
    //set boxes in grid
    setBoxesInGrid();
}
