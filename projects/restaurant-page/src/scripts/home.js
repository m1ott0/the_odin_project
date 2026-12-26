// Image imports
import starsImage from "../assets/images/stars.png";
import acaiImage from "../assets/images/sublime-açaí.png";
// Homepage creation Function
function homePage() {
// DOM Selections
  const homeTitle = document.getElementById("home-button")
  const menuTitle = document.getElementById("menu-button")
  const aboutTitle = document.getElementById("about-button")
  const oldContentDiv = document.getElementById("content");
  const newContentDiv = document.createElement("div");
  const leftSideDiv = document.createElement("div");
  const leftSloganDiv1 = document.createElement("div");
  const leftSloganDiv2 = document.createElement("div");
  const leftSloganSpan1 = document.createElement("SPAN");
  const leftSloganSpan2 = document.createElement("SPAN");
  const leftDescDiv = document.createElement("div");
  const leftDescSpan = document.createElement("SPAN");
  const leftButton = document.createElement("button");
  const leftReviewDiv = document.createElement("div");
  const leftReviewImg = document.createElement("img");
  const leftReviewDescDiv = document.createElement("div");
  const leftReviewDataDiv1 = document.createElement("div");
  const leftReviewDataDiv2 = document.createElement("div");
  const rightImage = document.createElement("img");
  // Current page effect
  menuTitle.classList.remove("current")
  aboutTitle.classList.remove("current")
  homeTitle.classList.add("current")
  // Append children
  newContentDiv.append(leftSideDiv, rightImage);
  leftSideDiv.append(
    leftSloganDiv1,
    leftSloganDiv2,
    leftDescDiv,
    leftButton,
    leftReviewDiv,
  );
  leftReviewDiv.append(leftReviewImg, leftReviewDescDiv);
  leftReviewDescDiv.append(leftReviewDataDiv1, leftReviewDataDiv2);
  // Style elements
  newContentDiv.classList.add("home-content");
  newContentDiv.setAttribute("id", "content");
  leftSideDiv.classList.add("home-left");
  leftSloganDiv1.classList.add("sublime-slogan");
  leftSloganSpan1.style.color = "#2F942A";
  leftSloganSpan1.append("Fresh");
  leftSloganDiv1.append("Eat ", leftSloganSpan1);
  leftSloganDiv2.classList.add("sublime-slogan");
  leftSloganSpan2.style.color = "#5fd15a";
  leftSloganSpan2.append("Better");
  leftSloganDiv2.append("Live ", leftSloganSpan2);
  leftDescDiv.classList.add("sublime-description");
  leftDescSpan.classList.add("current");
  leftDescSpan.textContent = "Sublime Açaí";
  leftDescDiv.append(
    "Enjoy the taste of the traditional brazilian açaí at ",
    leftDescSpan,
    ", a comfortable and relaxing place to have unforgettable experiences.",
  );
  leftButton.setAttribute("id", "home-button");
  leftButton.classList.add("catchy-button");
  leftButton.textContent = "MENU";
  leftReviewDiv.classList.add("home-review");
  leftReviewImg.src = starsImage;
  leftReviewImg.classList.add("stars");
  leftReviewDescDiv.classList.add("review-description");
  leftReviewDataDiv1.textContent = "4.9";
  leftReviewDataDiv2.textContent = "1,856 Google Reviews";
  rightImage.src = acaiImage;
  rightImage.setAttribute("id", "home-img");
  oldContentDiv.replaceWith(newContentDiv);
}
export { homePage };
