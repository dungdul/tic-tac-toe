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
  // This will be used by ScreenController to check the state of the game and display message accordingly
  // The possible values are "playing", "won", and "tied"
  let gameState;
  let winner;

  const getGameState = () => gameState;

  const getWinner = () => winner;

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

    winner = gameBoard.getWinner();
    if (winner) {
      gameState = "won";
      gameBoard.printBoard();
      console.log(`${winner.name} wins!`);
      return;
    }

    if (gameBoard.isTied()) {
      gameState = "tied";
      gameBoard.printBoard();
      console.log("The game is tied!");
      return;
    }

    playerManager.switchActivePlayer();
    printNewRound();
  }

  const resetGame = (playerOneName, playerTwoName) => {
    playerManager.setPlayerNames(playerOneName, playerTwoName);
    playerManager.resetActivePlayer();
    gameBoard.resetBoard();
    gameState = "playing";
    printNewRound();
  }

  return {
    getGameState,
    getWinner,
    playRound,
    resetGame,
    getBoard: gameBoard.getBoard,
    getActivePlayer: playerManager.getActivePlayer,
  };
}

function ScreenController() {
  const gameController = GameController();
  const nameContainer = document.querySelector(".name-container");
  const gameBoardDiv = document.querySelector(".game-board");
  const messageDiv = document.querySelector(".message");
  const startButton = document.querySelector("#start-button");

  const updateScreen = () => {
    // Update display message according to the game's state
    switch (gameController.getGameState()) {
      case "playing":
        messageDiv.textContent = `${gameController.getActivePlayer().name}'s turn`;
        break;
      case "won":
        messageDiv.textContent = `${gameController.getWinner().name} wins!`;
        break;
      case "tied":
        messageDiv.textContent = "The game is tied";
        break;
      default:
        throw new Error("Value of gameState is invalid");
    }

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

  const updateNameContainer = (playerOneName, playerTwoName) => {
    function createNameDiv(name) {
      const nameDiv = document.createElement("div");
      nameDiv.textContent = name;
      nameDiv.classList.add("name");
      return nameDiv;
    }

    nameContainer.textContent = "";
    nameContainer.append(
      createNameDiv(playerOneName),
      createNameDiv("-"),
      createNameDiv(playerTwoName),
    );
  };

  const startGame = () => {
    // Prompt for player's names form user
    // If user presses cancel, stop immediately
    const playerOneName = prompt("Player one's name:", "X");
    if (!playerOneName) return;
    const playerTwoName = prompt("Player two's name:", "O");
    if (!playerTwoName) return;
    updateNameContainer(playerOneName, playerTwoName);
    gameController.resetGame(playerOneName, playerTwoName);

    // If the game board is clicked, the cell will be marked
    // However, if the game has ended, clicking will do nothing
    gameBoardDiv.addEventListener("click", e => {
      if (gameController.getGameState() === "playing") {
        gameController.playRound(e.target.dataset.row, e.target.dataset.column);
        updateScreen();
      }
    })

    updateScreen();
  };

  startButton.addEventListener("click", e => {
    startGame();
  });

  // Initial render
  startGame();
}

ScreenController();