/* ======================================================
   A SMALL APOLOGY
   Clean Script.js
   Part 1
====================================================== */

// ---------- Elements ----------

const loader = document.getElementById("loader");

const welcomePage = document.getElementById("welcome");
const flowerPage = document.getElementById("flowerPage");
const letterPage = document.getElementById("letterPage");
const endPage = document.getElementById("endPage");
const finalPage = document.getElementById("finalPage");

const flower = document.getElementById("flower");
const letterBox = document.getElementById("letter");

const yesButton = document.getElementById("yesBtn");
const laterButton = document.getElementById("laterBtn");

const musicButton = document.getElementById("musicToggle");
const music = document.getElementById("bgMusic");

const particles = document.getElementById("particles");

let laterCount = 0;
let musicPlaying = false;


// ---------- Loader ----------

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.pointerEvents = "none";

        setTimeout(() => {

            loader.style.display = "none";

        }, 1000);

    }, 3000);

});


// ---------- Floating Particles ----------

function createParticles(){

    if(!particles) return;

    for(let i = 0; i < 35; i++){

        const particle = document.createElement("div");

        particle.className = "particle";

        particle.style.left = Math.random()*100 + "vw";

        particle.style.animationDuration =
            (8 + Math.random()*10) + "s";

        particle.style.animationDelay =
            Math.random()*8 + "s";

        particles.appendChild(particle);

    }

}

createParticles();


// ---------- Page Transition ----------

function changePage(current,next){

    current.classList.remove("active");

    setTimeout(()=>{

        next.classList.add("active");

    },600);

}


// ---------- Welcome ----------

function goToFlower(){

    changePage(
        welcomePage,
        flowerPage
    );

}


// ---------- Flower ----------

if(flower){

    flower.addEventListener("click",()=>{

        flower.classList.add("bloom");

        setTimeout(()=>{

            changePage(
                flowerPage,
                letterPage
            );

        },1500);

    });

}


// ---------- Letter ----------

if(letterBox){

    letterBox.addEventListener("click",()=>{

        letterBox.classList.add("open");

    });

}


// ---------- Continue ----------

function showEnding(){

    changePage(
        letterPage,
        endPage
    );

}


// ---------- Finish ----------

function showFinalMessage(){

    changePage(
        endPage,
        finalPage
    );
}
    /* ======================================================
   A SMALL APOLOGY
   Clean Script.js
   Part 2
====================================================== */

// ---------- Yes Button ----------
function acceptFlower(){

    letterBox.innerHTML = `
I'm truly sorry.

I never wanted to hurt you, and I deeply regret my actions.

Every word here comes from my heart.

Thank you for taking the time to read this apology.

No matter what happens, I truly wish you happiness, peace, and countless reasons to smile.

🌸
`;

    changePage(
        flowerPage,
        letterPage
    );

}



// ---------- Maybe Later ----------
let moveStep = 0;

function laterClicked(){

    if(laterCount === 0){
        laterButton.innerHTML = "I really mean my apology 🥺";
        laterCount++;
        return;
    }

    if(laterCount === 1){
        laterButton.innerHTML = "please don't deny🥺";
        laterCount++;
        return;
    }

    moveStep++;

    if(moveStep === 1){

        laterButton.style.transform = "translateY(-120px)";

    }

    else if(moveStep === 2){

        laterButton.style.transform = "translate(-170px,-120px)";

    }

    else if(moveStep === 3){

        laterButton.style.transform = "translate(170px,120px)";

    }

    else if(moveStep === 4){

        laterButton.style.opacity = "0";
        laterButton.style.pointerEvents = "none";

        yesButton.style.transition = "all .8s ease";
        yesButton.style.transform = "translateX(120px) scale(1.15)";
    }

}


// ---------- Music ----------

if(musicButton && music){

    musicButton.addEventListener("click",()=>{

        if(!musicPlaying){

            music.play();

            musicPlaying = true;

            musicButton.innerHTML = "🔊";

        }

        else{

            music.pause();

            musicPlaying = false;

            musicButton.innerHTML = "🎵";

        }

    });

}


// ---------- Restart ----------

function restartWebsite(){

    welcomePage.classList.add("active");

    flowerPage.classList.remove("active");
    letterPage.classList.remove("active");
    endPage.classList.remove("active");
    finalPage.classList.remove("active");

    laterCount = 0;

    if(flower){

        flower.classList.remove("bloom");

    }

    if(letterBox){

        letterBox.classList.remove("open");

    }

    laterButton.style.display = "inline-block";
    laterButton.className = "btn secondary";
    laterButton.innerHTML = "Maybe Later";

    yesButton.className = "btn";

    window.scrollTo(0,0);

}
