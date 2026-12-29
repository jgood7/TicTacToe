import type { GameState } from "../types/gameTypes";

export function renderStatus(
    container: HTMLParagraphElement,
    game: GameState
): void {
    switch(game.status){
        case "playing":
            container.textContent = `Player ${game.currentPlayer}'s turn`
            break;
        
        case "won":
            container.textContent = `Player ${game.winner} wins!`
            break;

        case "draw":
            container.textContent = "Draw!"
            break;
    }
}