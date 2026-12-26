// Image imports
function menuPage() {
// DOM Selections
  const homeTitle = document.getElementById("home")
  const menuTitle = document.getElementById("menu")
  const aboutTitle = document.getElementById("about")
  const oldContentDiv = document.getElementById("content");
  const newContentDiv = document.createElement("div");
  newContentDiv.classList.add("menu-content")
  newContentDiv.setAttribute("id", "content")

// Current page effect
  menuTitle.classList.add("current")
  aboutTitle.classList.remove("current")
  homeTitle.classList.remove("current")
  
  // Section 1 DOM
  const section1Title = document.createElement("div");
  const section1Hr = document.createElement("hr");
  const section1cards = document.createElement("div");
  const section1card1 = document.createElement("div");
  const section1card1name = document.createElement("div");
  const section1card1price = document.createElement("div");
  const section1card2 = document.createElement("div");
  const section1card2name = document.createElement("div");
  const section1card2price = document.createElement("div");
  const section1card3 = document.createElement("div");
  const section1card3name = document.createElement("div");
  const section1card3price = document.createElement("div");
  section1Title.classList.add("section1-title")
  section1Title.textContent = "Sizes"
  section1cards.classList.add("section1-cards")
  section1card1.classList.add("card")
  section1card1name.classList.add("card-name")
  section1card1name.textContent = "Small (200ml)"
  section1card1price.classList.add("card-price")
  section1card1price.textContent = "$2.00"
  section1card2.classList.add("card")
  section1card2name.classList.add("card-name")
  section1card2name.textContent = "Medium (440ml)"
  section1card2price.classList.add("card-price")
  section1card2price.textContent = "$3.10"
  section1card3.classList.add("card")
  section1card3name.classList.add("card-name")
  section1card3name.textContent = "Large (770ml)"
  section1card3price.classList.add("card-price")
  section1card3price.textContent = "$4.30"
  section1cards.append(section1card1, section1card2, section1card3)
  section1card1.append(section1card1name, section1card1price)
  section1card2.append(section1card2name, section1card2price)
  section1card3.append(section1card3name, section1card3price)
  newContentDiv.append(section1Title, section1Hr, section1cards)

  // Section 2 DOM
  const section2Title = document.createElement("div");
  const section2Hr = document.createElement("hr");
  const section2cards = document.createElement("div");
  const section2card1 = document.createElement("div");
  const section2card1name = document.createElement("div");
  const section2card2 = document.createElement("div");
  const section2card2name = document.createElement("div");
  const section2card3 = document.createElement("div");
  const section2card3name = document.createElement("div");
  const section2card4 = document.createElement("div");
  const section2card4name = document.createElement("div");
  const section2card5 = document.createElement("div");
  const section2card5name = document.createElement("div");
  const section2card6 = document.createElement("div");
  const section2card6name = document.createElement("div");
  section2Title.classList.add("section2-title")
  section2Title.textContent = "Side Dishes (at most 3)"
  section2cards.classList.add("section2-cards")
  section2card1.classList.add("card")
  section2card1name.classList.add("card-name")
  section2card1name.textContent = "Banana"
  section2card2.classList.add("card")
  section2card2name.classList.add("card-name")
  section2card2name.textContent = "Paçoca"
  section2card3.classList.add("card")
  section2card3name.classList.add("card-name")
  section2card3name.textContent = "Confetti"
  section2card4.classList.add("card")
  section2card4name.classList.add("card-name")
  section2card4name.textContent = "Granola"
  section2card5.classList.add("card")
  section2card5name.classList.add("card-name")
  section2card5name.textContent = "Milk Cream"
  section2card6.classList.add("card")
  section2card6name.classList.add("card-name")
  section2card6name.textContent = "Cocoa Powder"
  section2cards.append(section2card1, section2card2, section2card3, section2card4, section2card5, section2card6)
  section2card1.append(section2card1name)
  section2card2.append(section2card2name)
  section2card3.append(section2card3name)
  section2card4.append(section2card4name)
  section2card5.append(section2card5name)
  section2card6.append(section2card6name)
  newContentDiv.append(section2Title, section2Hr, section2cards)

  // Section 3 DOM
  const section3Title = document.createElement("div");
  const section3Hr = document.createElement("hr");
  const section3cards = document.createElement("div");
  const section3card1 = document.createElement("div");
  const section3card1name = document.createElement("div");
  const section3card1price = document.createElement("div");
  const section3card2 = document.createElement("div");
  const section3card2name = document.createElement("div");
  const section3card2price = document.createElement("div");
  const section3card3 = document.createElement("div");
  const section3card3name = document.createElement("div");
  const section3card3price = document.createElement("div");
  section3Title.classList.add("section3-title")
  section3Title.textContent = "Extras"
  section3cards.classList.add("section1-cards")
  section3card1.classList.add("card")
  section3card1name.classList.add("card-name")
  section3card1name.textContent = "Strawberry"
  section3card1price.classList.add("card-price")
  section3card1price.textContent = "$1.50"
  section3card2.classList.add("card")
  section3card2name.classList.add("card-name")
  section3card2name.textContent = "Kiwi"
  section3card2price.classList.add("card-price")
  section3card2price.textContent = "$1.50"
  section3card3.classList.add("card")
  section3card3name.classList.add("card-name")
  section3card3name.textContent = "Chocolate"
  section3card3price.classList.add("card-price")
  section3card3price.textContent = "$2.20"
  section3cards.append(section3card1, section3card2, section3card3)
  section3card1.append(section3card1name, section3card1price)
  section3card2.append(section3card2name, section3card2price)
  section3card3.append(section3card3name, section3card3price)
  newContentDiv.append(section3Title, section3Hr, section3cards)
  oldContentDiv.replaceWith(newContentDiv);
}
export { menuPage }