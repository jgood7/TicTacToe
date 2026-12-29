import { createBoard, placeMark } from './game/board.ts';
import { createGame, makeMove } from './game/game.ts';
import { checkWinner, checkDraw } from './game/rules.ts';

let game = createGame();

game = makeMove(game, 0);
game = makeMove(game, 3);
game = makeMove(game, 1);
game = makeMove(game, 4);
game = makeMove(game, 2);

console.log("Finished game:",game)