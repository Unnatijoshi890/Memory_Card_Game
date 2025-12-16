const gameBoard = document.getElementById("gameBoard");
const movesDisplay = document.getElementById("moves");
const statusText = document.getElementById("status");

let moves = 0;
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedCount = 0;

// Card values
const cardValues = ['🍎','🍌','🍇','🍓','🥝','🍍','🍉','🍒'];
let cards = [];

function createBoard() {
  gameBoard.innerHTML = "";
  moves = 0;
  matchedCount = 0;
  movesDisplay.textContent = moves;
  statusText.textContent = "";
  firstCard = null;
  secondCard = null;
  lockBoard = false;

  cards = [...cardValues, ...cardValues];
  cards.sort(() => 0.5 - Math.random());

  cards.forEach(value => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.value = value;
    card.innerText = "?";

    card.addEventListener("click", () => flipCard(card));
    gameBoard.appendChild(card);
  });
}

function flipCard(card) {
  if (lockBoard) return;
  if (card === firstCard) return;
  if (card.classList.contains("matched")) return;

  card.classList.add("flipped");
  card.innerText = card.dataset.value;

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  moves++;
  movesDisplay.textContent = moves;

  checkForMatch();
}

function checkForMatch() {
  if (firstCard.dataset.value === secondCard.dataset.value) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    matchedCount += 2;
    resetTurn();

    if (matchedCount === cards.length) {
      statusText.textContent = `🎉 Congratulations! You won in ${moves} moves.`;
    }
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      firstCard.innerText = "?";
      secondCard.innerText = "?";
      resetTurn();
    }, 1000);
  }
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function restartGame() {
  createBoard();
}

createBoard();
