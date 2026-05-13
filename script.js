const fruits = [
"🍎","🍊","🍌","🍓","🍇",
"🍉","🍍","🥝","🍒","🍑"
];

const gameArea = document.getElementById("gameArea");
const basket = document.getElementById("basket");

const scoreText = document.getElementById("score");
const livesText = document.getElementById("lives");

const finalScore = document.getElementById("finalScore");

let score = 0;
let lives = 3;

let basketX = 50;

let gameRunning = false;

let fruitArray = [];

let spawnInterval;
let updateInterval;

/* START */
document.getElementById("startBtn")
.addEventListener("click",startGame);

function startGame(){

    score = 0;
    lives = 3;

    scoreText.textContent = score;
    livesText.textContent = lives;

    fruitArray.forEach(f=>f.el.remove());

    fruitArray = [];

    document
    .getElementById("startScreen")
    .classList.add("hidden");

    document
    .getElementById("gameOverScreen")
    .classList.add("hidden");

    gameRunning = true;

    // buah muncul lebih santai
    spawnInterval = setInterval(spawnFruit,1200);

    updateInterval = setInterval(updateGame,16);
}

/* SPAWN */
function spawnFruit(){

    if(!gameRunning) return;

    const fruit = document.createElement("div");

    fruit.classList.add("fruit");

    fruit.textContent =
    fruits[Math.floor(Math.random()*fruits.length)];

    const x =
    Math.random()*
    (gameArea.clientWidth-50);

    fruit.style.left = x+"px";
    fruit.style.top = "-50px";

    gameArea.appendChild(fruit);

    // buah lebih pelan
    fruitArray.push({
        el:fruit,
        x:x,
        y:-50,
        speed:0.7 + Math.random()*1
    });
}

/* UPDATE */
function updateGame(){

    const basketRect =
    basket.getBoundingClientRect();

    fruitArray = fruitArray.filter(fruit=>{

        fruit.y += fruit.speed;

        fruit.el.style.top =
        fruit.y+"px";

        const rect =
        fruit.el.getBoundingClientRect();

        /* Collision */
        if(
            rect.bottom >= basketRect.top &&
            rect.left < basketRect.right &&
            rect.right > basketRect.left
        ){

            score += 10;

            scoreText.textContent = score;

            createEffect(rect.left,rect.top);

            fruit.el.remove();

            return false;
        }

        /* Miss */
        if(fruit.y > gameArea.clientHeight){

            lives--;

            livesText.textContent = lives;

            fruit.el.remove();

            if(lives <= 0){
                endGame();
            }

            return false;
        }

        return true;
    });
}

/* EFFECT */
function createEffect(x,y){

    const effect = document.createElement("div");

    effect.innerHTML = "✨";

    effect.style.position = "absolute";

    effect.style.left = x+"px";
    effect.style.top = y+"px";

    effect.style.fontSize = "30px";

    effect.style.animation =
    "fade 0.5s forwards";

    gameArea.appendChild(effect);

    setTimeout(()=>{
        effect.remove();
    },500);
}

/* MOVE */
function moveBasket(x){

    basketX = x;

    if(basketX < 0) basketX = 0;
    if(basketX > 100) basketX = 100;

    basket.style.left = basketX+"%";
}

/* MOUSE */
gameArea.addEventListener("mousemove",(e)=>{

    const rect =
    gameArea.getBoundingClientRect();

    const x =
    ((e.clientX-rect.left)
    /rect.width)*100;

    moveBasket(x);
});

/* TOUCH */
gameArea.addEventListener("touchmove",(e)=>{

    const rect =
    gameArea.getBoundingClientRect();

    const x =
    ((e.touches[0].clientX-rect.left)
    /rect.width)*100;

    moveBasket(x);

},{passive:true});

/* KEYBOARD */
document.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowLeft"){
        moveBasket(basketX-5);
    }

    if(e.key==="ArrowRight"){
        moveBasket(basketX+5);
    }
});

/* MOBILE BUTTON */
document.getElementById("leftBtn")
.addEventListener("touchstart",()=>{

    moveBasket(basketX-7);
});

document.getElementById("rightBtn")
.addEventListener("touchstart",()=>{

    moveBasket(basketX+7);
});

/* END */
function endGame(){

    gameRunning = false;

    clearInterval(spawnInterval);
    clearInterval(updateInterval);

    finalScore.textContent = score;

    document
    .getElementById("gameOverScreen")
    .classList.remove("hidden");
}