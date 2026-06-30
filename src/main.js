let user1 = "anonymous";
let user2 = "";
let listGame = ['rock', 'paper', 'scissors'];
let user1Choice = null;
let user2Choice = null;
let user1Scope = 0;
let user2Scope = 0;
let userDraw = 0;

export const start = () => {
  document.getElementById("play").hidden = true;
  document.getElementById("choice-block").hidden = false;

  const nameUser1 = document.getElementById("user1-name");
  if (nameUser1) {
    nameUser1.textContent = user1.toUpperCase();
    document.getElementById("rename").value = user1;
  }
};

export const renameUserName = (event) => {
  user1 = event.target.value;
  document.getElementById("user1-name").textContent = user1.toUpperCase();
};

function helpChoiceUser2(user) {
  document.getElementById("user2").hidden = false;
  document.getElementById("user2-name").textContent = user.toUpperCase();
  document.getElementById("choice-block").hidden = true;
}

function randomChoice(list){
  return list[Math.floor(Math.random() * list.length)];
}

export const choiceUserComputer = () => {
  user2 = "computer";
  helpChoiceUser2(user2);
  document.getElementById("board-game-btns__user1").hidden = false;
};

export const choiceUserHuman = () => {
  user2 = "human";
  helpChoiceUser2(user2);
  document.getElementById("board-game-btns__user1").hidden = false;
  document.getElementById("board-game-btns__user2").hidden = false;
};

export const game = (event) => {
  if (user2 === 'computer') {
    const target = event.target;
    if (target.id === 'user1_rock') user1Choice = 'rock';
    if (target.id === 'user1_paper') user1Choice = 'paper';
    if (target.id === 'user1_scissors') user1Choice = 'scissors';
    console.log(user1Choice);
    user2Choice = randomChoice(listGame);

    if (user2Choice && user1Choice) {
      finishRound();
    }
  } else {
    const target = event.target;
    if(user1Choice && user2Choice){
      user1Choice= null;
      user2Choice = null;
    }
    if (target.id === 'user1_rock') user1Choice = 'rock';
    if (target.id === 'user1_paper') user1Choice = 'paper';
    if (target.id === 'user1_scissors') user1Choice = 'scissors';
    console.log(user1Choice);
    console.log(user2Choice);
  }
};

export const gameHuman = (event, player) => {
  const target = event.target;
  if(user1Choice && user2Choice){
      user1Choice= null;
      user2Choice = null;
    }
  if (player === 'human') {
    if (target.id === 'user2_rock') user2Choice = 'rock';
    if (target.id === 'user2_paper') user2Choice = 'paper';
    if (target.id === 'user2_scissors') user2Choice = 'scissors';
  }

  if (user1Choice && user2Choice) {
    finishRound();
  }
};

function finishRound() {
  const result = compareChoices(user1Choice, user2Choice);
  document.getElementById("result").textContent = `User1: ${user1Choice}, User2: ${user2Choice}, Result: ${result}`;

  if(result === 'User1 wins!') user1Scope++;
  else if(result === 'User2 wins!') user2Scope++;
  else userDraw++;

  updateScopeAndDraw();

  user1Choice = null;
  user2Choice = null;
}

function updateScopeAndDraw(){
  document.getElementById('user1-scope').textContent = user1Scope;
  document.getElementById('user2-scope').textContent = user2Scope;
  document.getElementById('scope-draw').textContent = userDraw;
}

function compareChoices(choice1, choice2) {
  if (choice1 === choice2) return "Draw";
  if (
    (choice1 === "rock" && choice2 === "scissors") ||
    (choice1 === "paper" && choice2 === "rock") ||
    (choice1 === "scissors" && choice2 === "paper")
  ) {
    return "User1 wins!";
  } else {
    return "User2 wins!";
  }
}
