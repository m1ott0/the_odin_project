// 1. Imports
import "./style.css"
import { homePage } from "./scripts/home.js"
import { menuPage } from "./scripts/menu.js"

// 2. Constants



// 3. Variables / State



// 4. DOM selections
const container = document.querySelector(".container")
const homeBtn = document.getElementById("home")
const homeImg = document.getElementById("brand-logo")
const menuBtn = document.getElementById("menu")
const menuOrderBtn = document.getElementById("order-button")

// 5. Helper functions



// 6. Main functions



// 7. Event listeners
homeBtn.addEventListener("click", homePage)
homeImg.addEventListener("click", homePage)
menuBtn.addEventListener("click", menuPage)
menuOrderBtn.addEventListener("click", menuPage)
container.addEventListener("click", (event) => {
  if (event.target.matches("#menu-button")) {
    menuPage()
  }
});

// 8. Initialization
