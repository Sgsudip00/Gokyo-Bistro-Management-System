const screens = Array.from(document.querySelectorAll(".screen"));
const nav = document.getElementById("screenNav");
const title = document.getElementById("screenTitle");
const counter = document.getElementById("screenCounter");
const prev = document.getElementById("prevScreen");
const next = document.getElementById("nextScreen");
const total = document.getElementById("cartTotal");

let activeIndex = 0;
let cartValue = 0;

function renderNav() {
  nav.innerHTML = "";
  screens.forEach((screen, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = `<span>${screen.dataset.nav}</span><small>${String(index + 1).padStart(2, "0")}</small>`;
    button.addEventListener("click", () => showScreen(index));
    nav.appendChild(button);
  });
}

function showScreen(index) {
  activeIndex = (index + screens.length) % screens.length;
  screens.forEach((screen, i) => screen.classList.toggle("active", i === activeIndex));
  Array.from(nav.children).forEach((button, i) => button.classList.toggle("active", i === activeIndex));
  title.textContent = screens[activeIndex].dataset.title;
  counter.textContent = `${activeIndex + 1} / ${screens.length}`;
}

document.addEventListener("click", (event) => {
  const jump = event.target.closest("[data-jump]");
  if (jump) {
    showScreen(Number(jump.dataset.jump) - 1);
  }

  const add = event.target.closest("[data-add]");
  if (add) {
    cartValue += Number(add.dataset.add);
    total.textContent = `Rs ${cartValue}`;
    add.textContent = "Added";
    setTimeout(() => {
      add.textContent = "Add";
    }, 900);
  }
});

prev.addEventListener("click", () => showScreen(activeIndex - 1));
next.addEventListener("click", () => showScreen(activeIndex + 1));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showScreen(activeIndex - 1);
  if (event.key === "ArrowRight") showScreen(activeIndex + 1);
});

renderNav();
showScreen(0);
