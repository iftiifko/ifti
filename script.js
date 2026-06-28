/* ======================================
   LOADING SCREEN
====================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 600);

    }, 1200);

});


/* ======================================
   MOBILE MENU
====================================== */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


/* ======================================
   CLOSE MENU AFTER CLICK
====================================== */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* ======================================
   SMOOTH SCROLL
====================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({

            behavior:"smooth"

        });

    });

});


/* ======================================
   NAVBAR SHADOW
====================================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 50){

        navbar.style.boxShadow =
        "0 8px 25px rgba(212,175,55,.25)";

    }

    else{

        navbar.style.boxShadow = "none";

    }

});
/* ======================================
   TYPING ANIMATION
====================================== */

const typingText = document.querySelector(".hero-content h3");

const words = [
    "Student",
    "Web Designer",
    "Creative Learner",
    "Future Developer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingText.textContent =
        currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        typingText.textContent =
        currentWord.substring(0, charIndex--);

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 120);
}

typeEffect();


/* ======================================
   SCROLL REVEAL ANIMATION
====================================== */

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.20
});

sections.forEach(section => {

    observer.observe(section);

});


/* ======================================
   BACK TO TOP BUTTON
====================================== */

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "flex";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* ======================================
   BUTTON HOVER EFFECT
====================================== */

document.querySelectorAll(".btn,.btn-outline")
.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform =
        "translateY(-5px) scale(1.05)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform =
        "translateY(0) scale(1)";

    });

});
