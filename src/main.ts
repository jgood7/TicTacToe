import { createGame, makeMove } from './game/game.ts';
import { renderBoard } from './ui/boardView.ts';
import { renderStatus } from './ui/statusView.ts';
import { renderControls } from './ui/controls.ts';
import "./style.css";

const boardElementResult = document.querySelector<HTMLDivElement>("#board");
const statusElementResult = document.querySelector<HTMLParagraphElement>("#status");
const controlsElementResult = document.querySelector<HTMLDivElement>("#controls");

if (!boardElementResult || !statusElementResult || !controlsElementResult){
  throw new Error("Required HTML elements not found.");
}

const boardElement : HTMLDivElement = boardElementResult;
const statusElement : HTMLParagraphElement = statusElementResult;
const controlsElement : HTMLDivElement = controlsElementResult;

let game = createGame();

function updateUI(): void{
  renderBoard(boardElement,game.board,handleCellClick);
  renderStatus(statusElement,game);
}

function handleCellClick(position: number): void {
  try{
    game = makeMove(game,position)
    updateUI();
  } catch(error) {
    console.error(error)
  }
}

function handleRestart():void{
  game = createGame();
  updateUI();
}

renderControls(controlsElement,handleRestart);
updateUI();