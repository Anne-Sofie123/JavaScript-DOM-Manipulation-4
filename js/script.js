"use strict";

/* -------------------------------------------------
   1) SCROLL-OBSERVER: Tildel .show-animate ved scroll
--------------------------------------------------- */
const sections = document.querySelectorAll("section");

// Overvåg scroll og aktiver .show-animate på sektioner
window.onscroll = () => {
  sections.forEach((sec) => {
    const scrollDistance = window.scrollY;
    const secDistance = sec.offsetTop;

    if (scrollDistance >= secDistance) {
      sec.classList.add("show-animate");
    } else {
      sec.classList.remove("show-animate");
    }
  });
};

/* -------------------------------------------------
   2) HOVER-EFFEKT PÅ FØRSTE SEKTION (eksempel)
--------------------------------------------------- */
const sectionOne = document.querySelector(".sec1");

if (sectionOne) {
  sectionOne.addEventListener("mouseover", function () {
    this.classList.add("scale");
  });

  sectionOne.addEventListener("mouseout", function () {
    this.classList.remove("scale");
  });
}


// NYT NYT Vanilla JS

const engineSound = new Audio("audio/car-engine-sound.mp3");

const Car1 = document.getElementById("#car1");
const Car2 = document.getElementById("#car2");
const Car3 = document.getElementById("#car3");

if (car1) {
   Car1.addEventListener("click", function() {
      engineSound.play();
      car1.classList.toggle("flipped");
   });
}

if (Car2) {
   Car2.addEventListener("click", function() {
      engineSound.play();
      Car2.classList.toggle("flipped");
   });
}

if (Car3) {
   Car3.addEventListener("click", function() {
      engineSound.play();
      Car3.classList.toggle("flipped");
   });
}