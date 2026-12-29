import type {Board, Player} from "../types/gameTypes";

export function createBoard(): Board{
    return Array(9).fill(null);
}

export function placeMark(
    board: Board,
    position: number,
    player: Player
): Board{
    
    if(!Number.isInteger(position)||position<0||position>=9){
        throw new Error("Invalid board position");
    }
    
    if (board[position]!==null){
        throw new Error("Board position is already occupied");
    }

    const newBoard = [...board];
    newBoard[position] = player;

    return newBoard;

}