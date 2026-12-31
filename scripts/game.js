let canvas;
let ctx;
let world;
let keyboard = new Keyboard();
let gameOverTimer;
window.gameStarted = false;

function init(){
    canvas = document.getElementById("canvas");
   
    document.getElementById('startButton').addEventListener('click', startGame);
    document.getElementById('settingsButton').addEventListener('click', openSettings);
    document.getElementById('replayButton').addEventListener('click', replayGame);
    document.getElementById('winReplayButton').addEventListener('click', replayGame);
    document.getElementById('homeFromLoss').addEventListener('click',homeScreen);
    document.getElementById('homeFromWin').addEventListener('click',homeScreen);
    if (sessionStorage.getItem('autoStart') === 'true') {
    sessionStorage.removeItem('autoStart');
    startGame();
}
}

document.addEventListener("keydown", (e) =>{
    if(e.keyCode == 39){
        keyboard.RIGHT = true;
    }

    if(e.keyCode == 37){
        keyboard.LEFT = true;
    }

    if(e.keyCode == 38){
        keyboard.UP = true;
    }

    if(e.keyCode == 40){
        keyboard.DOWN = true;
    }

    if(e.keyCode == 32){
        keyboard.SPACE = true;
    }
    
    if(e.keyCode == 68){
        keyboard.D = true;
    }
});

document.addEventListener("keyup", (e) =>{
    if(e.keyCode == 39){
        keyboard.RIGHT = false;
    }

    if(e.keyCode == 37){
        keyboard.LEFT = false;
    }

    if(e.keyCode == 38){
        keyboard.UP = false;
    }

    if(e.keyCode == 40){
        keyboard.DOWN = false;
    }

    if(e.keyCode == 32){
        keyboard.SPACE = false;
    }

    if(e.keyCode == 68){
        keyboard.D = false;
    }
  
})

function startGame() {
    document.getElementById('homeScreen').style.display = 'none';
    window.gameStarted = false;
    world = new World(canvas, keyboard);
    world.character.position_Y = -255;
    world.character.speedY = 0;

    const landingInterval = setInterval(() => {
        if (world.character.position_Y >= 180) {
            world.character.position_Y = 180;
            world.character.speedY = 0;
            window.gameStarted = true;
            clearInterval(landingInterval);
        }
    }, 40);
}

function openSettings() {
    document.getElementById('settingsDialog').showModal();
}

function showGameOver() {
    if (gameOverTimer) return;

    gameOverTimer = setTimeout(() => {
        const gameOverScreen = document.getElementById('gameOverScreen');
        gameOverScreen.style.display = 'flex';
    }, 1000);
}

function replayGame() {
    sessionStorage.setItem('autoStart', 'true');
    location.reload();
}

function showGameWon(){
    setInterval(() => {const gameWonScreen = document.getElementById('gameWonScreen');
        gameWonScreen.style.display = 'flex';
},1000);
}

function homeScreen(){
     sessionStorage.removeItem('autoStart');
     location.reload();
    document.getElementById('homeScreen').style.display = 'flex';
}