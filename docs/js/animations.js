import { initDropdowns } from "flowbite";
const slider = document.getElementsByClassName("slider");
let mouseP = false;
let startX;
let scrollLeft;

slider.addEventListener("mousedown", (index) => {
  mouseP = true;
  slider.classList.remove("scroll-smooth");
  startX = index.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener("mousedown", () => {
  mouseP = false;
});

slider.addEventListener("mouseup", () => {
  mouseP = false;
  slider.classList.add("scroll-smooth");
});

slider.addEventListener("mousemove", (index) => {
  if (!mouseP) return;
  index.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const slide = (x - startX) * 1.5;
  slider.scrollLeft = scrollLeft - slide;
});
initDropdowns();
