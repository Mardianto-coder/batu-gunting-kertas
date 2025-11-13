// Simple rock-paper-scissors game (JavaScript version)
function getUserChoice() {
  const choices = ['rock', 'paper', 'scissors'];
  return choices[Math.floor(Math.random() * choices.length)];
}

function getComputerChoice() {
  const choices = ['rock', 'paper', 'scissors'];
  return choices[Math.floor(Math.random() * choices.length)];
}

function decideWinner(user, computer) {
  if (user === computer) return 'Draw!';
  if (
    (user === 'rock' && computer === 'scissors') ||
    (user === 'paper' && computer === 'rock') ||
    (user === 'scissors' && computer === 'paper')
  ) return 'You win!';
  return 'Computer wins!';
}

const userChoice = getUserChoice();
const computerChoice = getComputerChoice();
console.log(`You chose: ${userChoice}`);
console.log(`Computer chose: ${computerChoice}`);
console.log(decideWinner(userChoice, computerChoice));
