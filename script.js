
// ==========================
// MEMORY GALLERY
// ==========================

let current = 0;


function showMemory(){


const image = document.getElementById("memoryImage");

const message = document.getElementById("hoverMessage");

const caption = document.getElementById("imageCaption");

const counter = document.getElementById("imageCounter");



if(image){

image.style.opacity = "0";

setTimeout(() => {

    image.src = memories[current].image;

},150);

image.onload = () => {

    image.style.opacity = "1";

};

}


if(message){

message.innerHTML = memories[current].message;

}


if(caption){

caption.innerHTML = memories[current].caption;

}


if(counter){

counter.innerHTML = 
`${String(current + 1).padStart(2,"0")} / ${memories.length}`;

}



// Last image par button show

const nextPageContainer = document.getElementById("nextPageContainer");


if(nextPageContainer){


if(current === memories.length - 1){

nextPageContainer.style.display="block";

}

else{

nextPageContainer.style.display="none";

}


}


}



// Next button

const nextBtn=document.getElementById("nextBtn");


if(nextBtn){

nextBtn.addEventListener("click",()=>{


if(current < memories.length-1){

current++;

showMemory();

}


});

}



// Previous button

const prevBtn=document.getElementById("prevBtn");


if(prevBtn){

prevBtn.addEventListener("click",()=>{


if(current > 0){

current--;

showMemory();

}


});

}



// First load

showMemory();

// Load first memory





// ==========================
// BIRTHDAY CELEBRATION
// ==========================

if(document.querySelector(".birthday-page")){


function launchConfetti(){

confetti({

particleCount:180,

spread:120,

origin:{y:0.6}

});

}


launchConfetti();

setTimeout(launchConfetti,1200);

setTimeout(launchConfetti,2400);

setTimeout(launchConfetti,3600);


}



// ==========================
// CAKE SURPRISE
// ==========================

const cake=document.getElementById("cake");


if(cake){


cake.addEventListener("click",()=>{


confetti({

particleCount:400,

spread:360,

origin:{y:.55}

});


});


}



// ==========================
// FINAL SURPRISE
// ==========================

const finishBtn = document.getElementById("finishBtn");
const thankPopup = document.getElementById("thankPopup");
const closePopup = document.getElementById("closePopup");

if (finishBtn) {

    finishBtn.addEventListener("click", () => {

        confetti({
            particleCount: 500,
            spread: 360,
            origin: { y: 0.6 }
        });

        setTimeout(() => {

            if (thankPopup) {
                thankPopup.style.display = "flex";
            }

        }, 1000);

    });

}

if (closePopup) {

    closePopup.addEventListener("click", () => {

        thankPopup.style.display = "none";

    });

}


// ==========================
// PAGE TRANSITION
// ==========================


const pageLinks=document.querySelectorAll("a[href$='.html']");


pageLinks.forEach(link=>{


link.addEventListener("click",function(e){


const href=this.getAttribute("href");


if(!href) return;


e.preventDefault();


document.body.classList.add("fade-out");


setTimeout(()=>{


window.location.href=href;


},700);


});


});

// ==========================
// BACKGROUND MUSIC
// ==========================

const music = document.getElementById("bgMusic");

if (music) {

    // Last saved position restore
    const savedTime = localStorage.getItem("musicTime");

    if (savedTime) {
        music.currentTime = parseFloat(savedTime);
    }

    // Music play
    function startMusic() {

        music.play().catch(() => {});

    }

    // Hero page
    const startBtn = document.querySelector(".start-btn");

    if (startBtn) {

        startBtn.addEventListener("click", startMusic);

    } else {

        // Other pages
        startMusic();

    }

    // Save current time every second
    setInterval(() => {

        localStorage.setItem("musicTime", music.currentTime);

    }, 1000);

}