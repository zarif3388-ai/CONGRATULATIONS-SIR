const openingText = document.getElementById('openingText');
const enterButton = document.getElementById('enterButton');
const content = document.getElementById('content');
const garden = document.getElementById('garden');
const randomPhrase = document.getElementById('randomPhrase');
const chapter2Btn = document.getElementById('chapter2Btn');
const annoyingButtonScene = document.getElementById('annoyingButton');
const runawayButton = document.getElementById('runawayButton');
const buttonMessage = document.getElementById('buttonMessage');
const chapter3Btn = document.getElementById('chapter3Btn');
const mysteryFiles = document.getElementById('mysteryFiles');
const fileOutput = document.getElementById('fileOutput');
const vaultBtn = document.getElementById('vaultBtn');
const secretVault = document.getElementById('secretVault');
const revealSecretBtn = document.getElementById('revealSecretBtn');
const vaultCountdown = document.getElementById('vaultCountdown');
const secretReveal = document.getElementById('secretReveal');
const miniGames = document.getElementById('miniGames');
const startFlowerGame = document.getElementById('startFlowerGame');
const flowerGameStage = document.getElementById('flowerGameStage');
const flowerScoreDisplay = document.getElementById('flowerScore');
const startKnifeGame = document.getElementById('startKnifeGame');
const knifeGameStage = document.getElementById('knifeGameStage');
const knifeScoreDisplay = document.getElementById('knifeScore');
const bolbonaDisplay = document.getElementById('bolbonaDisplay');
const bolbonaButton = document.getElementById('bolbonaButton');
const startLoader = document.getElementById('startLoader');
const loaderFill = document.getElementById('loaderFill');
const loaderText = document.getElementById('loaderText');
const personalityBtn = document.getElementById('personalityBtn');
const personalityMeter = document.getElementById('personalityMeter');
const surveyResult = document.getElementById('surveyResult');
const surveyButtons = document.querySelectorAll('.survey-btn');
const timelineSection = document.getElementById('timeline');
const timelineBtn = document.getElementById('timelineBtn');
const finalDoorBtn = document.getElementById('finalDoorBtn');
const hiddenEnding = document.getElementById('hiddenEnding');
const endingText = document.getElementById('endingText');
const finalNote = document.getElementById('finalNote');
const secretOverlay = document.getElementById('secretOverlay');
const jumpscareOverlay = document.getElementById('jumpscareOverlay');
const openingScene = document.getElementById('opening');
const flowerField = document.getElementById('flowerField');
const folders = document.querySelectorAll('.folder');

let openedChapters = 0;
let clickedAnywhere = 0;
let flowerClicks = 0;
let lastMove = { x: 0, y: 0, time: Date.now() };
let inactivityTimer;
let randomPhraseInterval;
let openingSequence = [
  'Congratulations...',
  '\n\nYou survived your exams.',
  '\n\nNow survive this website.'
];

function typeOpeningText(lines, target, callback) {
  let text = lines.join('');
  let index = 0;
  const tick = setInterval(() => {
    if (index >= text.length) {
      clearInterval(tick);
      callback?.();
      return;
    }
    target.textContent += text[index];
    index += 1;
  }, 55);
}

function showSection(section) {
  document.querySelectorAll('main > section').forEach((el) => el.classList.add('hidden'));
  section.classList.remove('hidden');
  section.scrollIntoView({ behavior: 'smooth' });
}

let overlayTimeoutId = null;
function showOverlay(message, duration = 2500) {
  clearTimeout(overlayTimeoutId);
  secretOverlay.textContent = message;
  secretOverlay.classList.remove('hidden');
  overlayTimeoutId = setTimeout(() => secretOverlay.classList.add('hidden'), duration);
}

function startFakeVirusCountdown() {
  let timer = 15;
  secretOverlay.classList.remove('hidden');
  const update = () => {
    if (timer <= 0) {
      secretOverlay.textContent = 'WARNING\nSYSTEM HACKED\nDownloading... 99%\nRelax. I was bored.\nHowla says hi.';
      setTimeout(() => secretOverlay.classList.add('hidden'), 4200);
      return;
    }
    secretOverlay.textContent = `WARNING\nSYSTEM HACKED\nLaunching in ${timer} seconds...\nHowla is watching.`;
    timer -= 1;
    setTimeout(update, 1000);
  };
  update();
}

function playJumpscareSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const ctx = new AudioContext();
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(280, now);
  osc.frequency.exponentialRampToValueAtTime(1200, now + 0.15);
  gain.gain.setValueAtTime(0.02, now);
  gain.gain.exponentialRampToValueAtTime(0.35, now + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.25);
}

function triggerJumpscare() {
  playJumpscareSound();
  jumpscareOverlay.classList.remove('hidden');
  document.body.classList.add('jumpscare-glitch');
  setTimeout(() => {
    jumpscareOverlay.classList.add('hidden');
    document.body.classList.remove('jumpscare-glitch');
  }, 2600);
}

function startRandomPhrases() {
  randomPhraseInterval = setInterval(() => {
    const choices = [
      'Bolbona 😶',
      'Chup 🔪',
      'Howla says meow. 🐈',
      'Beware the witch cat.'
    ];
    const choice = choices[Math.floor(Math.random() * choices.length)];
    randomPhrase.textContent = choice;
    setTimeout(() => {
      randomPhrase.textContent = '';
    }, 2000);
  }, 4200);
}

function resetInactivity() {
  // Inactivity questions removed; no red screen prompt after idle.
  clearTimeout(inactivityTimer);
}

function setStage(stage) {
  document.body.dataset.stage = stage;
}

enterButton.addEventListener('click', () => {
  openingScene.classList.add('hidden');
  content.classList.remove('hidden');
  showSection(garden);
  setStage('garden');
  startRandomPhrases();
  resetInactivity();
});

garden.addEventListener('click', () => {
  clickedAnywhere += 1;
  if (clickedAnywhere % 2 === 0) {
    showOverlay('Howla says stop poking the witch, little mortal.');
  }
  if (clickedAnywhere % 3 === 0) {
    showOverlay('HEY! I WAS TALKING.');
  }
  if (clickedAnywhere % 5 === 0) {
    showOverlay('The cat thinks you look suspicious.');
  }
});

chapter2Btn.addEventListener('click', () => {
  showSection(annoyingButtonScene);
  setStage('button');
});

let buttonCount = 0;
runawayButton.addEventListener('mouseenter', (event) => {
  if (buttonCount >= 4) return;
  const moveX = (Math.random() * 180) - 90;
  const moveY = (Math.random() * 120) - 60;
  runawayButton.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

runawayButton.addEventListener('click', () => {
  buttonCount += 1;
  const responses = [
    'Seriously?',
    "You're proving every warning sign wrong.",
    'I see you like danger.',
    'Fine. You win.',
    'Howla says no more.',
    'The cat told me your move.'
  ];
  buttonMessage.textContent = responses[Math.min(buttonCount - 1, responses.length - 1)];
  if (buttonCount >= 4) {
    chapter3Btn.classList.remove('hidden');
  }
  if (buttonCount === 2) {
    showOverlay('Why are you still clicking? The witch is annoyed.');
  }
  if (buttonCount === 5) {
    showOverlay('The cat is smirking.');
  }
});

chapter3Btn.addEventListener('click', () => {
  showSection(mysteryFiles);
  setStage('mystery');
});

folders.forEach((folder) => {
  folder.addEventListener('click', () => {
    const file = folder.dataset.file;
    const lines = {
      friend: 'Password incorrect.\n\nActually there wasn\'t a password.\n\nThere is only Howla...',
      hidden: 'Congratulations.\n\nYou discovered absolutely nothing.',
      top: 'This folder is empty. Or maybe it knows you too well.',
      classified: 'You were not supposed to see this.\n\nToo late. Howla is watching.'
    };
    fileOutput.textContent = lines[file] || 'The file is too secret.';
  });
});

vaultBtn.addEventListener('click', () => {
  showSection(secretVault);
  setStage('vault');
});

revealSecretBtn.addEventListener('click', () => {
  revealSecretBtn.disabled = true;
  startFakeVirusCountdown();
  setTimeout(() => {
    vaultCountdown.textContent = '';
    secretReveal.textContent = '5 Year';
    setTimeout(() => {
      secretReveal.textContent = '2022';
      document.getElementById('miniGamesBtn').classList.remove('hidden');
    }, 1000);
  }, 16000);
});

const miniGamesBtn = document.getElementById('miniGamesBtn');
miniGamesBtn.addEventListener('click', () => {
  showSection(miniGames);
  setStage('minigames');
});

let flowerScore = 0;
let flowerTotal = 0;
let flowerGameActive = false;
let flowerGameInterval;

function createFlower() {
  const flower = document.createElement('div');
  flower.className = 'flower';
  const size = 34 + Math.random() * 26;
  flower.style.width = `${size}px`;
  flower.style.height = `${size}px`;
  flower.style.left = `${Math.random() * 85}%`;
  flower.style.top = `-60px`;
  flower.textContent = '🌸';
  flower.style.fontSize = `${size}px`;
  flower.style.transition = 'transform 0.15s ease';
  flowerGameStage.appendChild(flower);
  const fall = setInterval(() => {
    const currentTop = parseFloat(flower.style.top);
    if (currentTop > flowerGameStage.clientHeight) {
      flower.remove();
      clearInterval(fall);
      return;
    }
    flower.style.top = `${currentTop + 2 + Math.random() * 3}px`;
  }, 20);
  flower.addEventListener('click', (e) => {
    e.stopPropagation();
    flower.remove();
    flowerScore += 1;
    flowerTotal += 1;
    flowerScoreDisplay.textContent = flowerScore;
    if (flowerTotal % 10 === 0) {
      showOverlay('Chup.');
      flowerScore -= 2;
      flowerScoreDisplay.textContent = Math.max(0, flowerScore);
    }
    if (flowerTotal === 20) {
      showOverlay('Achievement Unlocked:\nProfessional Flower Destroyer.');
    }
    clearInterval(fall);
  });
}

startFlowerGame.addEventListener('click', () => {
  if (flowerGameActive) return;
  flowerGameActive = true;
  flowerScore = 0;
  flowerTotal = 0;
  flowerScoreDisplay.textContent = flowerScore;
  flowerGameStage.innerHTML = '<div class="flower-score">Score: <span id="flowerScore">0</span></div>';
  flowerGameInterval = setInterval(createFlower, 800);
  setTimeout(() => {
    clearInterval(flowerGameInterval);
    flowerGameActive = false;
    showOverlay('The flowers stopped falling.');
  }, 14000);
});

let knifeScore = 0;
let knifeGameActive = false;
let knifeInterval;

function createKnife() {
  const knife = document.createElement('div');
  knife.className = 'knife';
  knife.textContent = '🔪';
  const size = 32 + Math.random() * 24;
  knife.style.fontSize = `${size}px`;
  knife.style.left = `${Math.random() * 80}%`;
  knife.style.top = `${Math.random() * 80}%`;
  knifeGameStage.appendChild(knife);
  const drift = setInterval(() => {
    const x = parseFloat(knife.style.left);
    const y = parseFloat(knife.style.top);
    knife.style.left = `${Math.min(92, Math.max(0, x + (Math.random() - 0.5) * 6))}%`;
    knife.style.top = `${Math.min(92, Math.max(0, y + (Math.random() - 0.5) * 6))}%`;
  }, 100);
  knife.addEventListener('mouseenter', () => {
    knifeScore += 1;
    knifeScoreDisplay.textContent = knifeScore;
    knife.remove();
    clearInterval(drift);
  });
}

startKnifeGame.addEventListener('click', () => {
  if (knifeGameActive) return;
  knifeGameActive = true;
  knifeScore = 0;
  knifeScoreDisplay.textContent = knifeScore;
  knifeGameStage.innerHTML = '<div class="knife-score">Survived: <span id="knifeScore">0</span></div>';
  const scoreSpan = document.getElementById('knifeScore');
  knifeInterval = setInterval(() => {
    createKnife();
  }, 700);
  setTimeout(() => {
    clearInterval(knifeInterval);
    knifeGameActive = false;
    showOverlay('You got chopped.');
  }, 14000);
});

let bolbonaCounter = 0;
const bolbonaStages = ['Bolbona', 'Bolbona.', 'Bolbona!!', 'BOLBONA!!!', 'I SAID BOLBONA.', 'Fine...\n\nI\'ll tell.'];
bolbonaButton.addEventListener('click', () => {
  bolbonaCounter = Math.min(bolbonaCounter + 1, bolbonaStages.length - 1);
  bolbonaDisplay.textContent = bolbonaStages[bolbonaCounter];
  if (bolbonaCounter >= 3) {
    showOverlay('Howla sighs: Enough with the Bolbona.');
  }
});

startLoader.addEventListener('click', () => {
  loaderText.textContent = 'Loading...';
  let percent = 0;
  const loader = setInterval(() => {
    percent += 7;
    loaderFill.style.width = `${Math.min(percent, 99)}%`;
    if (percent >= 99) {
      clearInterval(loader);
      setTimeout(() => {
        loaderText.textContent = 'Almost...';
        setTimeout(() => {
          loaderText.textContent = 'Just kidding.';
          showOverlay('Howla slowed this down on purpose.');
        }, 1700);
      }, 1200);
    }
  }, 180);
});

personalityBtn.addEventListener('click', () => {
  showSection(personalityMeter);
  setStage('personality');
});

surveyButtons.forEach((button) => {
  button.addEventListener('click', () => {
    surveyResult.textContent = 'Knife 🔪';
    timelineBtn.classList.remove('hidden');
  });
});

timelineBtn.addEventListener('click', () => {
  showSection(timelineSection);
  setStage('timeline');
});

finalDoorBtn.addEventListener('click', () => {
  triggerJumpscare();
  setTimeout(() => {
    showOverlay('Howla says: Open the door if you dare.');
    showSection(hiddenEnding);
    setStage('ending');
    endingText.textContent = '';
    const finalLines = [
      'Before you leave...',
      '\n',
      'Someone wanted to tell you something.',
      '\n\nPause.',
      '\n',
      'Congratulations.',
      '\n',
      'You worked really hard.',
      '\n',
      'Someone is really proud of you.',
      '\n\n',
      'Your hater...',
      '\n\n',
      'Zarif ❤️'
    ];
    let index = 0;
    const full = finalLines.join('');
    const typer = setInterval(() => {
      if (index >= full.length) {
        clearInterval(typer);
        finalNote.classList.remove('hidden');
        document.getElementById('crushCard').classList.remove('hidden');
        return;
      }
      endingText.textContent = full.slice(0, index + 1);
      index += 1;
    }, 60);
  }, 2500);
});

window.addEventListener('mousemove', (event) => {
  lastMove = { x: event.clientX, y: event.clientY, time: Date.now() };
  resetInactivity();
});

window.addEventListener('load', () => {
  typeOpeningText(openingSequence, openingText, () => {
    enterButton.classList.add('ready');
  });
});
