export function renderControls(
    container: HTMLDivElement,
    onRestart: () => void
): void {
    container.innerHTML = "";

    const restartButton = document.createElement("button");

    restartButton.textContent = "Restart Game";
    restartButton.classList.add("restart-button");

    restartButton.addEventListener("click",() => {
        onRestart();
    });

    container.appendChild(restartButton);
}