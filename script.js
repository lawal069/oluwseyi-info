const skillIcons = [
  "images/skills/html.png",
  "images/skills/css.png",
  "images/skills/javascript.png",
  "images/skills/react.png",
  "images/skills/next.png",
  "images/skills/github.png",
  "images/skills/tailwind.png",
  "images/skills/word.png",
  "images/skills/excel.png",
  "images/skills/powerpoint.png",
  "images/skills/typescript.png",
  "images/skills/animoto.png",
  "images/skills/shadcn.png",
  "images/skills/styled-components.png",
];

const skillContainer = document.querySelector(".tech-skill")

skillIcons.forEach(icon=>{
  const img = document.createElement("img");
  img.src=icon;
  img.alt="skills icon";
  img.classList.add("skill-icon");
  skillContainer.appendChild(img);
})

// Select all sections and nav links
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navlinks a");

window.addEventListener("scroll", () => {
  let current = "";

  // Detect which section is visible
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120; // offset for fixed header
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  // Remove and add active class
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// creating button click show and hide navbar
var togglebtn = document.querySelector(".togglebtn");
      var nav = document.querySelector(".navlinks");
      var links = document.querySelector(".navlinks li");

      togglebtn.addEventListener("click", function () {
        this.classList.toggle("click");
        nav.classList.toggle("open");
      });
 