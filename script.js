 let score = JSON.parse(localStorage.getItem("score")) || {
    win: 0,
    lost: 0,
    tie: 0
  };

  updateScoreUI();

  function generateComputerChoice() {
    const choices = ["Bat", "Ball", "Stump"];
    return choices[Math.floor(Math.random() * 3)];
  }

  function playGame(userMove) {
    const computerMove = generateComputerChoice();
    let resultText = "";

    if (userMove === computerMove) {
      score.tie++;
      resultText = "🤝 It's a Tie!";
    } else if (
      (userMove === "Bat" && computerMove === "Ball") ||
      (userMove === "Ball" && computerMove === "Stump") ||
      (userMove === "Stump" && computerMove === "Bat")
    ) {
      score.win++;
      resultText = "🎉 You Won!";
    } else {
      score.lost++;
      resultText = "😞 Computer Won!";
    }

    localStorage.setItem("score", JSON.stringify(score));

    document.getElementById("userMove").innerText = `You chose: ${userMove}`;
    document.getElementById("computerMove").innerText = `Computer chose: ${computerMove}`;
    document.getElementById("result").innerText = resultText;

    updateScoreUI();
  }

  function updateScoreUI() {
    document.getElementById("wins").innerText = score.win;
    document.getElementById("losses").innerText = score.lost;
    document.getElementById("ties").innerText = score.tie;
  }

  function resetGame() {
    score = { win: 0, lost: 0, tie: 0 };
    localStorage.clear();
    updateScoreUI();
    document.getElementById("userMove").innerText = "Choose your move";
    document.getElementById("computerMove").innerText = "";
    document.getElementById("result").innerText = "";
  }