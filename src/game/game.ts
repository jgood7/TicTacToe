import type { GameState } from "../types/gameTypes";
import { createBoard, placeMark } from "./board";
import { checkWinner, checkDraw } from "./rules";

export function createGame():GameState {
    return {
        board: createBoard(),
        currentPlayer: "X",
        status: "playing",
        winner: null
    };
}

export function makeMove(
    game: GameState,
    position: number
):GameState {
    
    if(game.status!=="playing"){
        throw new Error("Game is already over.");
    }
    
    const newBoard = placeMark(
        game.board,
        position,
        game.currentPlayer
    );

    const winner = checkWinner(newBoard);

    if(winner!== null){
        return{
            ...game,
            board:newBoard,
            status: "won",
            winner
        };
    }

    if(checkDraw(newBoard)){
        return {
            ...game,
            board:newBoard,
            status:"draw"
        }
    }

    return{
        ...game,
        board:newBoard,
        currentPlayer: game.currentPlayer === "X" ? "O" : "X"
    };


}