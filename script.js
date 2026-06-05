const player = document.getElementById("player");
const obstacle = document.getElementById("obstacle");
const scoreText = document.getElementById("score");
const runFrames = [
    "assets/player/run1.png",
    "assets/player/run2.png",
    "assets/player/run3.png",
    "assets/player/run4.png"
];

let gameOver = false;
let currentFrame = 0;
let jumping = false;

player.style.backgroundImage =
'url("assets/player/run1.png")';

let score = 0;

let record = localStorage.getItem("payoyoRecord") || 0;

document.getElementById("record").innerText = "record: " + record;

let obstacleX = 1280;

document.addEventListener("keydown",(e)=>{

    if(e.code==="Space"){

        if(!jumping){

            jump();

        }

    }

});

setInterval(() => {

    if(!jumping){

        player.style.backgroundImage =
        `url(${runFrames[currentFrame]})`;

        currentFrame++;

        if(currentFrame >= runFrames.length){

            currentFrame = 0;

        }

    }

},120);

function jump(){

    jumping=true;

    player.style.backgroundImage =
'url("assets/player/jump1.png")';

setTimeout(() => {

    player.style.backgroundImage =
    'url("assets/player/jump2.png")';

},250);

setTimeout(() => {

    player.style.backgroundImage =
    'url("assets/player/jump3.png")';

},500);

    let position=120;

    let up=setInterval(()=>{

        if(position>=300){

            clearInterval(up);

            let down=setInterval(()=>{

                if(position<=120){

                    clearInterval(down);

                    jumping=false;
                    jumping = false;

                    player.style.backgroundImage =
                    'url("assets/player/run1.png")';
                }

                position-=5;

                player.style.bottom=position+"px";

            },20);

        }

        position+=5;

        player.style.bottom=position+"px";

    },20);

}

setInterval(()=>{

    obstacleX-=7;

    obstacle.style.left=obstacleX+"px";

    if(obstacleX < -80){
        
        if(score > record){

            record = score;

            localStorage.setItem(
                "payoyoRecord",
                record

            );

            document.getElementById(
                "record"
            ).innerText =
            "Record: " + record;
        }
        
        

        obstacleX = 1280;

        score++;

        scoreText.innerText = score;
    }

    const playerBottom =
    parseInt(player.style.bottom || 120);

    if(
        obstacleX > 120 &&
        obstacleX < 220 &&
        playerBottom < 180 &&
        !gameOver
        
    ){

        gameOver = true;         

        player.style.backgroundImage =
        'url("assets/player/hurt1.png")';
    
        setTimeout(() => {

            alert(
            "GAME OVER\n\nPuntuación: " + score
        );

        location.reload();

 
        },1000);
    } 

},20);