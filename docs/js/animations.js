const slider = document.querySelector(".slider");

if (slider) {
  let isDown = false;

  slider.addEventListener("mousedown", () => {
    isDown = true;
    slider.classList.remove("scroll-smooth");
  });

  slider.addEventListener("mouseup", () => {
    isDown = false;
    slider.classList.add("scroll-smooth");
  });

  slider.addEventListener("mouseleave", () => {
    isDown = false;
    slider.classList.add("scroll-smooth");
  });

  slider.addEventListener("mousemove", (i) => {
    if (!isDown) return;
    i.preventDefault();
    slider.scrollLeft -= i.movementX * 1.5;
  });
}

const dropButton = document.getElementById("dropdownButton");
const dropElement = document.getElementById("dropdown");

if (dropButton && dropElement) {
  dropButton.addEventListener("click", (i) => {
    i.preventDefault();
    dropElement.classList.toggle("hidden");
  });
}
