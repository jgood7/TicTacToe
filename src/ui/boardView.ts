import type { Board } from "../types/gameTypes";

export function renderBoard(
    container: HTMLDivElement,
    board:Board,
    onCellClick: (position: number) => void
): void {
    container.innerHTML = "";

    board.forEach((cell,index) => {
        const button = document.createElement("button");

        button.classList.add("cell");
        button.textContent = cell ?? "";
        button.disabled = cell !== null;

        button.addEventListener("click",() => {
            onCellClick(index);
        });
        container.appendChild(button);
    });
}