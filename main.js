const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// ============================
// 空（背景）
// ==============================
function drawSky(){
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, "#4facfe");   //上空
    grad.addColorStop(1, "#dfe9f3");   //地平線
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// =============================
// player
// =============================
const player = {
    x: 100,
    y: 300,
    vx: 0,
    vy: 0,
    onGround: false,
    state: "idle"  //idle＝right,left,up,rightUp「右上」,leftUp「左上」
};


// =============================
// coin
// =============================
let coins = [];
let effects =[];
let score = 0;

function placeCoin(x, y) {
    coins.push({
        x,
        y,
        frame: 0,
        alive: true
    });
}

// 初期配置
placeCoin(300, 320);
placeCoin(450, 280);
placeCoin(600, 320);

// =========================
// coin costume (+1 plus...)
// =========================

//coin +1
 const plus1Img = new Image();
plus1Img.src = "assets/effects/plus1.svg"

// coinImg
const coinImgs = [];
for (let i = 1; i <= 8; i++) {
    const img = new Image();
    img.src = `assets/coin/coin${i}.svg`;
    coinImgs.push(img);
}



// =========================
// 入力
// =========================
const keys = {};
addEventListener("keydown", e => keys[e.key] = true);
addEventListener("keyup", e => keys[e.key] = false);


// =========================
// Update
// =========================
function update(){
    // player操作
    player.vx = 0;
    if(keys["ArrowRight"]) player.vx = 3;
    if(keys["AroowLeft"]) player.vx = -3;

    if(keys["ArrowUp"] && player.onGround){
        player.vy = -10;
        player.onGround = false;
    }

    player.vy += 0.5; //重力
    player.x += player.vx;
    player.y += player.vy;

    // 地面. Ground
    if (player.y > 320){
        player.y = 320;
        player.vy = 0;
        player.onGround = true;
    }


// 状態（costume切り替え） EFFECTS
if (!player.onGround && player.vx > 0) player.state = "rightUp";
else if (!player.onGround && player.vx < 0) player.state = "leftUp";
else if (!player.onGround) player.state = "up";
else if (!player.vx > 0) player.state = "right"; 
else if (!player.vx < 0) player.state = "left";
else player.state = "idle";

// ---coin----
coins.forEach(c => {
    if (!c.alive) return;
    c.frame = (c.frame + 1) % 8;
    

    const dx = player.x - c.x;
    const dy = player.y - c.y;
    if(Math.abs(dx) < 20 && Math,abs(dy) < 20){
        c,alive = false;
        score++;

        effects.push({
            x: c.x,
            y: c.y,
            alpha: 1
        });
    }
});

// ---coin/+1 effect---
effects.forEach(e => {
    e.y -= 1;
    e.alpha -= 0.02;
});
effects = effects.filter(e => e.alpha > 0);
}

//=========================
//描画 
//=========================
function draw(){
    drawSky();

// coin
coins.forEach(c => {
    if(!c.alive) return;
    const img = coinImgs[c.frame];
    img,
    c.x - 8,
    c.y - 8,
    16,
    16
});

// --coin/ +1--
effects.forEach(e => {
    ctx.globalAlpha = e.alpha;
    ctx.drawImage(plus1Img, e.x - 8, e.y - 8, 16, 16);
    ctx.globalAlpha = 1;
});

// player[仮表示]
ctx.fillStyle = "red";
ctx.fillRect(player.x -10, player.y -20, 20, 20);

// score
ctx.fillStyle = "black";
ctx.fillText("Score: " + score, 10, 20);
}

// ==========================
// ループ（繰り返し）
// ==========================
function loop(){
    update();
    draw();
    requestAnimationFrame(loop);
}
loop();