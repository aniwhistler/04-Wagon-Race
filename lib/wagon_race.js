// TODO: write your code here
const p1 = document.querySelectorAll("#player1-race > td");
const p2 = document.querySelectorAll("#player2-race > td");

const thump = new Audio("thump.mp3");
const munch = new Audio("eating.mp3");

let p1Index = 0;
let p2Index = 0;

function gameOver() {
  console.log("here");
  if (p1Index === 13) {
    munch.play();
    window.alert("Congrats Player 1!");
    document.removeEventListener("keyup", pressKey);
    if (window.confirm("Do you want to reset?")) {
      location.reload();
    }
  } else if (p2Index === 13) {
    munch.play();
    window.alert("Congrats Player 2!");
    document.removeEventListener("keyup", pressKey);
    if (window.confirm("Do you want to reset?")) {
      location.reload();
    }
  }
}

function pressKey(event) {
  if (event.key === "q" && p1[p1Index + 1] !== undefined) {
    if (p1[p1Index].classList.value === "active") {
      p1[p1Index].classList.remove("active");
    } else {
      p1[p1Index].classList.remove("running");
    }
    p1[p1Index + 1].classList.add("running");
    p1Index += 1;
    gameOver();
  } else if (event.key === "p" && p2[p2Index + 1] !== undefined) {
    if (p2[p2Index].classList.value === "active") {
      p2[p2Index].classList.remove("active");
    } else {
      p2[p2Index].classList.remove("running");
    }
    p2[p2Index + 1].classList.add("running");
    p2Index += 1;
    gameOver();
  }
  thump.play();
}

document.addEventListener("keyup", pressKey);
