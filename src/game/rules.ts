import type {Board, Player} from "../types/gameTypes";

const WINNING_COMBINATIONS: number[][] = [
    //Horizontals
    [0,1,2],
    [3,4,5],
    [6,7,8],

    //Verticals
    [0,3,6],
    [1,4,7],
    [2,5,8],

    //Diagonals
    [0,4,8],
    [2,4,6]
];

export function checkWinner(board:Board):Player|null{
    //Check possible win combos
    for(const combination of WINNING_COMBINATIONS){
        const[a,b,c] = combination;
        //If "X" or "O" is in all three necessary spaces
        if(
            board[a] !==null &&
            board[a]===board[b] &&
            board[a]===board[c]
        ){
            //Return winner
            return board[a];
        }
    }
    //No winner
    return null;
}

export function checkDraw(board:Board):boolean {
    //Are all spaces used?
    return board.every(cell => cell !== null);
}