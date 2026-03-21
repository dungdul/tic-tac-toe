function GameBoard() {
  const row = 3;
  const column = 3;
  const board = [];
  
  const resetBoard = () => {
    for (let i = 0; i < row; i++) {
      board[i] = [];
      for (let j = 0; j < column; j++) {
        board[i].push(null);
      }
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
        const char = cell ? cell.mark : "-";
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
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };

  const resetActivePlayer = () => {
    activePlayer = players[0];
  };

  const setPlayerNames = (playerOneName, playerTwoName) => {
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

function GameController() {
  const gameBoard = GameBoard();
  const playerManager = PlayerManager();

  const printNewRound = () => {
    gameBoard.printBoard();
    console.log(`${playerManager.getActivePlayer().name}'s turn.`);
  };

  const playRound = (row, column) => {
    if (gameBoard.isValidMove(row, column)) {
      gameBoard.markCell(row, column, playerManager.getActivePlayer());
    }

    const winner = gameBoard.getWinner();
    if (winner) {
      // TODO
    }

    playerManager.switchActivePlayer();
    printNewRound();
  }

  const startGame = (playerOneName = "Player One", playerTwoName = "Player Two") => {
    playerManager.setPlayerNames(playerOneName, playerTwoName);
    playerManager.resetActivePlayer();
    gameBoard.resetBoard();
  }

  startGame();
  printNewRound();

  return {
    playRound,
    startGame,
  };
}

const game = GameController();