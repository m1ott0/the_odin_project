// 1. Imports

// 2. Constants

// 3. Variables / State

// 4. DOM selections

const soundBtn = document.getElementById("sound");
const roundResultDiv = document.querySelector(".round-result");
const formDialog = document.getElementById("form-dialog");
const form = document.querySelector("form");
const player1Input = document.getElementById("player1-input");
const player1MarkerCross = document.getElementById("cross");
const player1MarkerCircle = document.getElementById("circle");
const player2Input = document.getElementById("player2-input");
const player1Name = document.getElementById("player1-name");
const player2Name = document.getElementById("player2-name");
const player1Score = document.getElementById("player1-score");
const tieScore = document.getElementById("tie-score");
const player2Score = document.getElementById("player2-score");
const boardOptions = document.querySelectorAll(".plays");

// 5. Helper functions

const ultimateScoreChecker = () => {
  let player1CurrentScore = player1Score.textContent;
  let player1ScoreNumber = Number(player1CurrentScore);
  let tieCurrentScore = tieScore.textContent;
  let tieScoreNumber = Number(tieCurrentScore);
  let player2CurrentScore = player2Score.textContent;
  let player2ScoreNumber = Number(player2CurrentScore);
  if (
    player1ScoreNumber > 999 ||
    tieScoreNumber > 999 ||
    player2ScoreNumber > 999
  ) {
    roundResultDiv.textContent = "For how long are you playing these????";
    resetScore();
  }
};
const selectOptionId = (option) => {
  const optionAttribute = option.getAttribute("id");
  const boardPosition = Number(optionAttribute);
  return boardPosition;
};
const playerTurnLabel = (player) => {
  if (player === 2) {
    player1Name.classList.remove("playerTurn");
    player2Name.classList.add("playerTurn");
  } else {
    player2Name.classList.remove("playerTurn");
    player1Name.classList.add("playerTurn");
  }
};
const playDrawingAudio = () => {
  const drawingAudio = new Audio("./assets/audio/drawing.wav");
  if (soundBtn.firstElementChild.matches("#unmuted")) drawingAudio.play();
};
const playErasingAudio = () => {
  const erasingAudio = new Audio("./assets/audio/erasing.wav");
  if (soundBtn.firstElementChild.matches("#unmuted")) erasingAudio.play();
};
const penClickAudio = () => {
  const penClickAudio = new Audio("./assets/audio/pen-click.wav");
  if (soundBtn.firstElementChild.matches("#unmuted")) penClickAudio.play();
};
const resetBoard = () => {
  boardOptions.forEach((option) => {
    option.classList.remove("circle");
    option.classList.remove("cross");
  });
  gameFlow.resetArray();
};
const resetScore = () => {
  player1Score.textContent = "0";
  tieScore.textContent = "0";
  player2Score.textContent = "0";
};
const automaticReset = (arr) => {
  const nonMarkedArr = arr.filter((option) => {
    if (typeof option === "number") return option;
  });
  if (nonMarkedArr[0] === undefined) {
    const currentTieScore = tieScore.textContent;
    tieScore.textContent = Number(currentTieScore) + 1;
    roundResultDiv.textContent = `it's a draw!`;
    roundResultDiv.classList.add("victory")
    resetBoard();
  }
};

// 6. Main functions

const editPlayerInfo = (() => {
  let player1Marker = "X";
  let currentMarker;
  return {
    changeText() {
      if (player1MarkerCircle.checked) {
        player1Name.textContent = `${player1Input.value} (O)`;
        player2Name.textContent = `${player2Input.value} (X)`;
        player1Marker = "O";
      } else {
        player1Name.textContent = `${player1Input.value} (X)`;
        player2Name.textContent = `${player2Input.value} (O)`;
        player1Marker = "X";
      }
      gameFlow.changeTurn();
    },
    currentMarker(current) {
      if (current === 1) {
        currentMarker = player1Marker;
        return currentMarker;
      } else if (current === 2 && player1Marker === "X") {
        currentMarker = "O";
        return currentMarker;
      } else if (current === 2 && player1Marker === "O") {
        currentMarker = "X";
        return currentMarker;
      }
    },
    markOption(option) {
      playDrawingAudio();
      currentMarker === "X"
        ? option.classList.add("cross")
        : option.classList.add("circle");
    },
    winCheck(arr) {
      if (
        (arr[0] === "X" && arr[1] === "X" && arr[2] === "X") ||
        (arr[0] === "X" && arr[3] === "X" && arr[6] === "X") ||
        (arr[6] === "X" && arr[7] === "X" && arr[8] === "X") ||
        (arr[2] === "X" && arr[5] === "X" && arr[8] === "X") ||
        (arr[2] === "X" && arr[4] === "X" && arr[6] === "X") ||
        (arr[0] === "X" && arr[4] === "X" && arr[8] === "X") ||
        (arr[1] === "X" && arr[4] === "X" && arr[7] === "X") ||
        (arr[3] === "X" && arr[4] === "X" && arr[5] === "X")
      ) {
        if (player1Marker === "X") {
          let currentPlayer1Score = player1Score.textContent;
          player1Score.textContent = Number(currentPlayer1Score) + 1;
          roundResultDiv.textContent = `${player1Name.textContent} wins!`;
          roundResultDiv.classList.add("victory")
          resetBoard();
        } else {
          let currentPlayer2Score = player2Score.textContent;
          player2Score.textContent = Number(currentPlayer2Score) + 1;
          roundResultDiv.textContent = `${player2Name.textContent} wins!`;
          roundResultDiv.classList.add("victory")
          resetBoard();
        }
      } else if (
        (arr[0] === "O" && arr[1] === "O" && arr[2] === "O") ||
        (arr[0] === "O" && arr[3] === "O" && arr[6] === "O") ||
        (arr[6] === "O" && arr[7] === "O" && arr[8] === "O") ||
        (arr[2] === "O" && arr[5] === "O" && arr[8] === "O") ||
        (arr[2] === "O" && arr[4] === "O" && arr[6] === "O") ||
        (arr[0] === "O" && arr[4] === "O" && arr[8] === "O") ||
        (arr[1] === "O" && arr[4] === "O" && arr[7] === "O") ||
        (arr[3] === "O" && arr[4] === "O" && arr[5] === "O")
      ) {
        if (player1Marker === "O") {
          let currentPlayer1Score = player1Score.textContent;
          player1Score.textContent = Number(currentPlayer1Score) + 1;
          roundResultDiv.textContent = `${player1Name.textContent} wins!`;
          roundResultDiv.classList.add("victory")
          resetBoard();
        } else {
          let currentPlayer2Score = player2Score.textContent;
          player2Score.textContent = Number(currentPlayer2Score) + 1;
          roundResultDiv.textContent = `${player2Name.textContent} wins!`;
          roundResultDiv.classList.add("victory")
          resetBoard();
        }
      }
    },
  };
})();
const gameFlow = (() => {
  let boardArray = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  let currentPlayerTurn = 1;
  let currentMarker = editPlayerInfo.currentMarker(currentPlayerTurn);
  return {
    changeTurn() {
      if (currentPlayerTurn === 1) {
        currentPlayerTurn = 2;
        currentMarker = editPlayerInfo.currentMarker(currentPlayerTurn);
        roundResultDiv.textContent = `${player2Name.textContent} turn`;
        roundResultDiv.classList.remove("victory")
        playerTurnLabel(currentPlayerTurn);
      } else {
        currentPlayerTurn = 1;
        currentMarker = editPlayerInfo.currentMarker(currentPlayerTurn);
        roundResultDiv.textContent = `${player1Name.textContent} turn`;
        roundResultDiv.classList.remove("victory")
        playerTurnLabel(currentPlayerTurn);
      }
      editPlayerInfo.winCheck(boardArray);
      automaticReset(boardArray);
      ultimateScoreChecker();
    },
    selectOption(position) {
      if (typeof boardArray[boardArray.indexOf(position)] === "string") {
      } else {
        boardArray[boardArray.indexOf(position)] = currentMarker;
        console.log(boardArray);
      }
    },
    resetArray() {
      boardArray = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    },
  };
})();

// 7. Events

document.getElementById("edit").addEventListener("click", () => {
  formDialog.showModal()
  penClickAudio();
});
document.getElementById("closeDialogBtn").addEventListener("click", () => {
  form.reset();
  formDialog.close();
});
form.addEventListener("submit", (event) => {
  playDrawingAudio();
  event.preventDefault();
  editPlayerInfo.changeText();
  resetBoard();
  formDialog.close();
});
document.getElementById("reset").addEventListener("click", () => {
  playErasingAudio();
  resetScore();
  resetBoard();
});
soundBtn.addEventListener("click", () => {
  penClickAudio()
  if (soundBtn.firstElementChild.matches("#unmuted")) {
    soundBtn.firstElementChild.setAttribute("src", "./assets/icons/muted.svg");
    soundBtn.firstElementChild.setAttribute("id", "muted");
  } else {
    soundBtn.firstElementChild.setAttribute(
      "src",
      "./assets/icons/unmuted.svg",
    );
    soundBtn.firstElementChild.setAttribute("id", "unmuted");
  }
});
boardOptions.forEach((option) => {
  option.addEventListener("click", () => {
    if (
      option.classList.contains("circle") ||
      option.classList.contains("cross")
    ) {
    } else {
      const boardOption = selectOptionId(option);
      gameFlow.selectOption(boardOption);
      editPlayerInfo.markOption(option);
      gameFlow.changeTurn();
    }
  });
});
document.getElementById("changeBtn").addEventListener("click", () => {
  penClickAudio()
  gameFlow.changeTurn()
})

// 8. Initialization
