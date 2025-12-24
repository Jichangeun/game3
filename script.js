const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let playerX = canvas.width/2, playerY = canvas.height/2;
let isGameOver = false;
let startTime, currentTime;
let elasepdTime=0;
let highScore = localStorage.getItem('highScore')||0;
const background = new Image();
background.src='back.jpg';
const playerImg = new Image();
playerImg.src='astronaut.png';
const enemyImg = new Image();
enemyImg.src='alien2.png';

function drawBackground(){
  ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
}

// 적 배열
const enemies = [];

// 적 초기화 함수 (N개의 적 생성)
function initializeEnemies(count) {
    enemies.length=0;
    const playerRect = { x: playerX, y: playerY, width: 50, height: 50 };
  
    for (let i = 0; i < count; i++) {
    let newEnemy;
    while (true) {
      newEnemy = {
        x: Math.random() * (canvas.width - 50),
        y: Math.random() * (canvas.height - 50),
        width: 50,
        height: 50,
        speedX: Math.random() * 2 + 1,
        speedY: Math.random() * 2 + 1,
      };
       const hit =
        playerRect.x < newEnemy.x + newEnemy.width &&
        playerRect.x + playerRect.width > newEnemy.x &&
        playerRect.y < newEnemy.y + newEnemy.height &&
        playerRect.y + playerRect.height > newEnemy.y;

      if (!hit) break;
    }
    enemies.push(newEnemy);
  }
}

// 적 그리기
function drawEnemies() {
  enemies.forEach(enemy => {  // 배열의 모든 요소를 순회(반복작업)
    ctx.drawImage(enemyImg, enemy.x, enemy.y, enemy.width, enemy.height);
  });
}

// 적 움직임
function moveEnemies() {
  enemies.forEach(enemy => {
    enemy.x += enemy.speedX;
    enemy.y += enemy.speedY;

    // Canvas 경계에서 방향 변경
    if (enemy.x + enemy.width > canvas.width || enemy.x < 0) {
      enemy.speedX *= -1; // X 방향 반전
    }
    if (enemy.y + enemy.height > canvas.height || enemy.y < 0) {
      enemy.speedY *= -1; // Y 방향 반전
    }
  });
}

// 충돌 감지
function checkCollisions() {
  const player = { x: playerX, y: playerY, width: 50, height: 50 };

  enemies.forEach((enemy, index) => {
    if (
      player.x < enemy.x + enemy.width &&
      player.x + player.width > enemy.x &&
      player.y < enemy.y + enemy.height &&
      player.y + player.height > enemy.y
    ) {
      console.log('Collision detected!');
			isGameOver=true; //게임 종료
    }
  });
}

// 플레이어 그리기
function drawPlayer() {
  ctx.drawImage(playerImg, playerX, playerY, 50, 50);
}

function drawTime(){
  if(!isGameOver){
    currentTime=Date.now();
  }
  elasepdTime = ((currentTime-startTime)/1000).toFixed(2);
  ctx.font='20px Arial';
  ctx.fillStyle='white';
  ctx.fillText(`Time: ${elasepdTime} seconds`, 10, 40);
  ctx.fillText(`High Score: ${highScore} seconds`, 10, 60);
}
function updateHighScore(){
  if(elasepdTime>highScore){
    highScore = elasepdTime;
    localStorage.setItem('highScore', highScore);
    alert(`New High Score: ${highScore} seconds!`)
  }else{
    alert(`Game Over! YOur time: ${elasepdTime} seconds. High Score: ${highScore} seconds.`);
  }
}
// 게임 루프
function gameLoop() {
	if(isGameOver){
		updateHighScore();
		return;
	}
  ctx.clearRect(0, 0, canvas.width, canvas.height); // 화면 초기화
  drawBackground();
  drawTime();
  drawPlayer(); // 플레이어 그리기
  drawEnemies(); // 적 그리기
  moveEnemies(); // 적 이동
  checkCollisions(); // 충돌 감지
  requestAnimationFrame(gameLoop); // 다음 프레임 호출
}

// 키보드 입력 처리
window.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight' && playerX < canvas.width - 50) playerX += 10; // 오른쪽 이동
  if (event.key === 'ArrowLeft' && playerX >= 10) playerX -= 10;                // 왼쪽 이동
  if (event.key === 'ArrowUp' && playerY >= 10) playerY -= 10;                  // 위로 이동
  if (event.key === 'ArrowDown' && playerY < canvas.height - 50) playerY += 10; // 아래로 이동
});

background.onload = () => {
  startTime=Date.now();
  initializeEnemies(3);
  gameLoop();
};

