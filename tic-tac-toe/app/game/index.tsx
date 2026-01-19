import { useState } from 'react';

type Player = 'X' | 'O';
type SquareValue = Player | null;
type Squares = SquareValue[];

type SquareProps = {
  value: SquareValue;
  onSquareClick: () => void;
};

function Square({ value, onSquareClick }: SquareProps) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board() {
  // TODO: Initialize state for squares (array of 9 null values)
  const [squares, setSquares] = useState<Squares>(Array(9).fill(null));
  
  // TODO: Initialize state to track whose turn it is (X goes first)
  const [xIsNext, setXIsNext] = useState<boolean>(true);

  function handleClick(i: number) {
    // TODO: Implement square click handler
    // - Check if the game is already won or if the square is already filled
    // - If valid, create a new squares array with the current player's mark
    // - Update the squares state with the new array
    // - Toggle the xIsNext state to switch turns
  }

  // TODO: Calculate the winner using the calculateWinner function
  const winner = null; // Replace with calculateWinner(squares)
  

  const status: string = 'Next player: X'; // Replace with proper status logic

  return (
    <>
      <div className="status">{status}</div>

      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>

      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>

      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}

export default function Game() {
  return (
    <div className="game">
      <div className="game-board">
        <Board />
      </div>
    </div>
  );
}

function calculateWinner(squares: Squares): Player | null {
  // TODO: Implement winner calculation logic
  
  // Hint: Winning lines are:
  // Rows: [0,1,2], [3,4,5], [6,7,8]
  // Columns: [0,3,6], [1,4,7], [2,5,8]
  // Diagonals: [0,4,8], [2,4,6]
  
  return null;
}
