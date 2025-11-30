const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// posição inicial do personagem
let x = canvas.width / 2;
let y = canvas.height / 2;
let angle = 0;

// referência ao balão
const bubble = document.getElementById('speech-bubble');

// animação do pulinho e tremida
let jump = 0;
let shake = 0;

// obstáculos
const obstacles = [];
for(let i=0; i<8; i++){
  obstacles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    w: 50 + Math.random() * 100,
    h: 30 + Math.random() * 50,
    color: `rgba(80,180,100,0.6)`
  });
}

// sprite do personagem (ligeirinho)
const img = new Image();
img.src = "ligeirinho.png";

// desenhar personagem
function drawCharacter(){
  const size = 140 + jump;
  const sx = x - size / 2 + (Math.random() * shake);
  const sy = y - size / 2 + (Math.random() * shake);

  ctx.drawImage(img, sx, sy, size, size);

  shake *= 0.9;
}

// desenhar obstáculos
function drawObstacles(){
  for(const o of obstacles){
    ctx.fillStyle = o.color;
    ctx.fillRect(o.x, o.y, o.w, o.h);
  }
}

// atualizar balão
function updateSpeechBubble(){
  if(bubble.style.display !== "none"){
    bubble.style.left = x + "px";
    bubble.style.top = (y - 120) + "px";
  }
}

// clique no personagem
canvas.addEventListener("click", e => {
  const dx = e.clientX - x;
  const dy = e.clientY - y;
  const dist = Math.sqrt(dx*dx + dy*dy);

  if(dist < 80){
    // mostrar balão
    bubble.style.display = "block";

    // pulinho
    jump = 20;
    const jInt = setInterval(()=>{
      jump -= 1.5;
      if(jump <= 0){
        jump = 0;
        clearInterval(jInt);
      }
    }, 30);

    // tremida
    shake = 6;
    setTimeout(()=> shake=0, 400);

    // desaparecer balão depois de 2s
    setTimeout(()=> bubble.style.display = "none", 2000);
  }
});

// desenhar título com fonte divertida
function drawTitle(){
  ctx.fillStyle = "#ffeb3b";
  ctx.font = "64px Comic Sans MS, cursive, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Corrida da Raposinha", canvas.width/2, 60);
}

// loop principal
function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  // trajetória elíptica
  x = canvas.width/2 + Math.cos(angle) * 300;
  y = canvas.height/2 + Math.sin(angle) * 180;
  angle += 0.02;

  drawObstacles();
  drawCharacter();
  drawTitle();
  updateSpeechBubble();

  requestAnimationFrame(animate);
}

animate();
