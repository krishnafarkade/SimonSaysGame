let gemseq = [];
let userseq = [];

let started = false;
let level = 0;


let highScore = localStorage.getItem("highScore") || 0;
document.getElementById("highScore").innerText = highScore;

btn = ["yellow", "red", "purple", "green"];

h2 = document.querySelector("h2");
document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("game started");
        started = true;
        levelup();
    }
});

function gameflash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash")
    }, 250);
}

function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash")
    }, 250);
}
function levelup() {
    userseq = [];
    level++;
    h2.innerText = `level:${level}`;
    let coloridx = Math.floor(Math.random() * 3);
    let randcolor = btn[coloridx];
    let randbtn = document.querySelector(`.${randcolor}`);
    console.log(randbtn);
    gemseq.push(randcolor);
    console.log(gemseq);
    gameflash(randbtn);
}

function btnpress() {
    let btn = this;
    console.log(btn);
    userflash(btn);
    let usercolor = btn.getAttribute("id");
    userseq.push(usercolor);
    console.log(userseq);

    anscheck(userseq.length - 1);
}

let allbtns = document.querySelectorAll(".btn");
for (abtn of allbtns) {
    abtn.addEventListener("click", btnpress);
}

function anscheck(idx) {
    if (gemseq[idx] === userseq[idx]) {
        if (gemseq.length == userseq.length) {
            setTimeout(levelup, 1000);
        }
    } else {
        h2.innerHTML = `Game Over!,Your Score was <b>${level}<b><br>Press any key to start the game`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150)

        if (level > highScore) {
            highScore = level;
            localStorage.setItem("highScore", highScore);

            document.getElementById("highScore").innerText = highScore;
        }

        reset();
    }
}

function reset() {
    gemseq = [];
    userseq = [];

    started = false;
    level = 0;
}
