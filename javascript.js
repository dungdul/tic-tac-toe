function GameBoard() {
  const dimension = 3;
  const board = [];
  
  const resetBoard = () => {
    for (let i = 0; i < dimension; i++) {
      board[i] = [];
      for (let j = 0; j < dimension; j++) {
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

  const getWinnerFromArray = (arr) => {
    // Check if every cell in the array has the same player
    let hasSamePlayer = true;
    let currentCell = arr[0];
    let nextCell;
    for (let i = 0; i < dimension; i++) {
      // Get the next cell if the current cell is not the last cell. Then compare them
      if (i !== dimension - 1) {
        nextCell = arr[i + 1];
        if (currentCell !== nextCell) {
          hasSamePlayer = false;
          break;
        }
      }

      // Skip if an empty cell is found
      if (currentCell === null) {
        hasSamePlayer = false;
        break;
      }

      currentCell = nextCell;
    }

    return hasSamePlayer ? currentCell : null;
  };

  const getWinner = () => {
    let winner;

    // Turn columns and diagonals into arrays so that they can be checked by getWinnerFromArray()
    const transposedBoard = board[0].map((_, index) => board.map(row => row[index]));
    const diagonalOne = board.map((row, index) => row[index]);
    const diagonalTwo = board.map((row, index) => row[dimension - 1 - index]);

    // Put everything into a single array so that we only have to write one loop
    const arraysToBeChecked = board.concat(
      transposedBoard,
      [diagonalOne],
      [diagonalTwo],
    );

    // Check winner from each array
    for (const arr of arraysToBeChecked) {
      winner = getWinnerFromArray(arr);
      if (winner) return winner;
    }

    return null;
  };

  const isTied = () => {
    let hasEmptyCell = false;
    board.forEach(row => {
      row.forEach(cell => {
        if (!cell) hasEmptyCell = true;
      })
    })

    return hasEmptyCell ? false : true;
  };

  const printBoard = () => {
    // Turn each row into a line of text, then print it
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
    isTied,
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
    if (!gameBoard.isValidMove(row, column)) {
      console.log("The move is invalid");
      return;
    }
    
    gameBoard.markCell(row, column, playerManager.getActivePlayer());

    const winner = gameBoard.getWinner();
    if (winner) {
      gameBoard.printBoard();
      console.log(`${winner.name} wins!`);
      return;
    }

    if (gameBoard.isTied()) {
      gameBoard.printBoard();
      console.log("The game is tied!");
      return;
    }

    playerManager.switchActivePlayer();
    printNewRound();
  }

  const startGame = (playerOneName = "Player One", playerTwoName = "Player Two") => {
    playerManager.setPlayerNames(playerOneName, playerTwoName);
    playerManager.resetActivePlayer();
    gameBoard.resetBoard();
    printNewRound();
  }

  startGame();

  return {
    playRound,
    startGame,
    getBoard: gameBoard.getBoard,
    getActivePlayer: playerManager.getActivePlayer,
  };
}

function ScreenController() {
  const gameController = GameController();
  const playerTurnDiv = document.querySelector("#player-turn");
  const gameBoardDiv = document.querySelector("#game-board");

  const updateScreen = () => {
    // Update player's turn
    const activePlayer = gameController.getActivePlayer();
    playerTurnDiv.textContent = `${activePlayer.name} (${activePlayer.mark})'s turn`;

    // Clear the board
    gameBoardDiv.textContent = "";

    // Render board's cells
    gameController.getBoard().forEach((row, rowIndex) => {
      row.forEach((cell, columnIndex) => {
        const cellButton = document.createElement("button");
        cellButton.classList.add("cell");
        cellButton.textContent = cell ? cell.mark : "";

        // Add data attributes to identify row and column
        // These will passed into playround() when the cell is clicked
        cellButton.dataset.row = rowIndex;
        cellButton.dataset.column = columnIndex;

        gameBoardDiv.append(cellButton);
      })
    });
  };

  // Add event listener to the game board
  gameBoardDiv.addEventListener("click", (e) => {
    const row = e.target.dataset.row;
    const column = e.target.dataset.column;

    // Make sure the cell is actually clicked, not a gap in between
    if (!row || !column) return;

    gameController.playRound(row, column);
    updateScreen();
  })

  // Initial render
  updateScreen();
}

ScreenController();