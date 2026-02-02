const nav1 = document.getElementById("nav1");
const button1 = document.getElementById("button1");

button1.addEventListener("click", function () {
  nav1.classList.toggle("active");
});

const nav2 = document.getElementById("nav2");
const button2 = document.getElementById("button2");

button2.addEventListener("click", function () {
  nav2.classList.toggle("active");
});

const nav3 = document.getElementById("nav3");
const button3 = document.getElementById("button3");

button3.addEventListener("click", function () {
  nav3.classList.toggle("active");
});

const nav4 = document.getElementById("nav4");
const button4 = document.getElementById("button4");

button4.addEventListener("click", function () {
  nav4.classList.toggle("active");
});

const menu = document.getElementById("menu");
const burger = document.getElementById("divka");
const image = document.getElementById("image-pos");

menu.addEventListener("click", function () {
  burger.classList.toggle("active");
  image.classList.toggle("active");
});
