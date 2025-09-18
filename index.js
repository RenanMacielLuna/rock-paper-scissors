const prompt = require('prompt');

prompt.start();

const choices = ['paper', 'scissors', 'rock'];
prompt.get(['choice'], function (err, result) {
  const playerChoice = result.choice.toLowerCase();
  console.log(`Choice: ${playerChoice}`);
  if (choices.includes(playerChoice)) {
    const playerValue = choices.indexOf(playerChoice);
    const cpuValue = decideCpuChoice(Math.random());
    const result = verifyResults(playerValue, cpuValue);
    console.log(result);
  } else {
    console.log(`Please, type only 'rock', 'paper' or 'scissors'`);
  }
});

const decideCpuChoice = (cpuValue) => {
  if (cpuValue >= 0.0 && cpuValue <= 0.34) {
    console.log(`Computer chose paper`);
    return 0; //Paper
  } else if (cpuValue >= 0.35 && cpuValue <= 0.67) {
    console.log(`Computer chose scissors`);
    return 1; //Scissors
  }
  console.log(`Computer chose rock`);
  return 2; //Rock
};

const verifyResults = (playerChoice, cpuChoice) => {
  let res = 0;
  const playerWins = `User Wins`;
  const cpuWins = `Computer Wins`;
  const tie = `It's a tie`;
  if (playerChoice === cpuChoice) {
    return tie;
  } else if (playerChoice === 0 && cpuChoice === 2) {
    return playerWins; //Paper beats rock
  } else if (playerChoice === 1 && cpuChoice === 0) {
    return playerWins; //Scissors beats paper
  } else if (playerChoice === 2 && cpuChoice === 1) {
    return playerWins; // Rock beats scissor
  }
  return cpuWins;
};
