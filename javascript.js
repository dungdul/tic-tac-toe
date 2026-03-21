function GameBoard() {
  const row = 3;
  const column = 3;
  const board = [];
  
  const resetBoard = () => {
    for (let i = 0; i <= row; i++) {
      board.push([]);
    }
  };

  const getBoard = () => board;

  const isValidMove = (row, column) => {
    return board[row][column] ? false : true;
  };

  const markCell = (row, column, player) => {
    board[row][column] = player;
  };

  const getWinner = () => {
    // Todo
  };

  const printBoard = () => {
    // Turn each row into a line of text, then print it.
    // Empty cells will be printed with "-"
    board.forEach(row => {
      let line = "";
      row.forEach(cell => {
        const char = cell ? cell : "-";
        line = line + char;
      })
      console.log(line);
    })
  };

  return {
    resetBoard,
    getBoard,
    isValidMove,
    markCell,
    getWinner,
    printBoard,
  }
}

function PlayerManager() {
  const players = [
    {mark: "X"},
    {mark: "O"},
  ];

  let activePlayer = players[0];

  const getActivePlayer = () => activePlayer;

  const switchActivePlayer = () => {
    activePlayer = players[0] ? players[1] : players[0];
  };

  const resetActivePlayer = () => {
    activePlayer = players[0];
  };

  const setPlayerNames = (playerOneName = "Player One", playerTwoName = "Player Two") => {
    players[0].name = playerOneName;
    players[1].name = playerTwoName;
  };

  return {
    getActivePlayer,
    switchActivePlayer,
    resetActivePlayer,
    setPlayerNames,
  }
}