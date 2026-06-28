// ==========================
// ELEMENTOS
// ==========================

const pages = document.querySelectorAll(".page");

const startBtn = document.getElementById("startBtn");
const continueBtn = document.getElementById("continueBtn");
const yesBtn = document.getElementById("yesBtn");

const typedText = document.getElementById("typedText");
const stars = document.getElementById("stars");

let alreadyTyped = false;


// ==========================
// ESTRELLAS
// ==========================

for(let i=0;i<120;i++){

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random()*100 + "%";
    star.style.top = Math.random()*100 + "%";

    star.style.animationDuration =
        (2 + Math.random()*4) + "s";

    star.style.opacity = Math.random();

    stars.appendChild(star);

}


// ==========================
// CAMBIAR PAGINA
// ==========================

function showPage(id){

    pages.forEach(page=>{

        page.classList.remove("active");

    });

    document.getElementById(id).classList.add("active");

}


// ==========================
// EFECTO MAQUINA DE ESCRIBIR
// ==========================

function typeLetter(){

    if(alreadyTyped) return;

    alreadyTyped = true;

    typedText.innerHTML = "";

    let i = 0;

    const cursor = document.createElement("span");

    cursor.classList.add("cursor");

    typedText.appendChild(cursor);

    const interval = setInterval(()=>{

        cursor.remove();

        typedText.innerHTML += letter.charAt(i);

        typedText.appendChild(cursor);

        i++;

        if(i >= letter.length){

    clearInterval(interval);

    cursor.remove();

    continueBtn.classList.remove("hidden");

requestAnimationFrame(() => {
    continueBtn.style.opacity = "1";
    continueBtn.style.transform = "translateY(0)";
    continueBtn.style.pointerEvents = "auto";
});

    // Espera un momento y baja suavemente hasta el botón
    setTimeout(()=>{

        continueBtn.scrollIntoView({

            behavior:"smooth",

            block:"center"

        });

    },500);

}

    },20);

}


// ==========================
// BOTON NEXT
// ==========================

startBtn.addEventListener("click",()=>{

    showPage("page2");

    setTimeout(()=>{

        typeLetter();

    },500);

});


// ==========================
// CONTINUE
// ==========================

continueBtn.addEventListener("click",()=>{

    showPage("page3");

});


// ==========================
// BOTON SI
// ==========================

yesBtn.addEventListener("click",()=>{

    confetti({

        particleCount:250,

        spread:120,

        origin:{
            y:0.65
        }

    });

    setTimeout(()=>{

        showPage("page4");

    },700);

});