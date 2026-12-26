// 1. Imports
import "./style.css"
import { homePage } from "./scripts/home.js"
import { menuPage } from "./scripts/menu.js"

// 2. Constants



// 3. Variables / State



// 4. DOM selections

const homeBtn = document.getElementById("home-button")
const homeImg = document.getElementById("brand-logo")
const menuBtn = document.getElementById("menu-button")
const menuOrderBtn = document.getElementById("order-button")

// 5. Helper functions



// 6. Main functions



// 7. Event listeners

homeBtn.addEventListener("click", homePage)
homeImg.addEventListener("click", homePage)
menuBtn.addEventListener("click", menuPage)
menuOrderBtn.addEventListener("click", menuPage)

// 8. Initialization
