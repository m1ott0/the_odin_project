// TODO: create function for remove book functionality
// TODO: fix the issue on the button event listening
// TODO: create function for marker color
const arrLibrary = [];

let currentBook;
let currentTitle;
let currentAuthor;
let currentPages;
let currentStatus;
let currentMarker;

const library = document.getElementById("library");
const bookTitle = document.getElementById("form-title");
const bookAuthor = document.getElementById("form-author");
const bookPages = document.getElementById("form-number");
const bookStatus = document.getElementById("form-status");
const bookMarker = document.getElementById("form-marker");
const form = document.querySelector("form");
const dialog = document.getElementById("formDialog");
const changeStatusBtn = document.querySelectorAll(".status-button");

document.getElementById("openBtn").addEventListener("click", () => {
  dialog.showModal();
});
document.getElementById("closeDialogBtn").addEventListener("click", () => {
  dialog.close();
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  createCard();
  dialog.close();
});
document.getElementById("theme-switcher").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
changeStatusBtn.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.textContent === "Not Read") {
      button.textContent = "Currently Reading";
    } else if (button.textContent === "Currently Reading") {
      button.textContent = "Read";
    } else if (button.textContent === "Read") {
      button.textContent = "Not Read";
    }
  });
});

function createCard() {
  currentTitle = bookTitle.value;
  currentAuthor = bookAuthor.value;
  currentPages = bookPages.value;
  currentStatus = bookStatus.value;
  currentMarker = bookMarker.value;
  const container = document.createElement("div");
  const img = document.createElement("img");
  const title = document.createElement("p");
  const author = document.createElement("p");
  const pages = document.createElement("p");
  const checkDiv = document.createElement("div");
  const statusButton = document.createElement("button");
  container.append(img);
  container.append(title);
  container.append(author);
  container.append(pages);
  container.append(checkDiv);
  container.append(statusButton);
  img.setAttribute("src", "./assets/icons/cross.svg");
  img.setAttribute("alt", "remove book");
  img.setAttribute("title", "Remove Book");
  title.textContent = `Title:${currentTitle}`;
  author.textContent = `Title:${currentAuthor}`;
  pages.textContent = `Title:${currentPages}`;
  statusButton.textContent = currentStatus;
  statusButton.classList.add("status-button");
  container.classList.add("card");
  library.append(container);
  currentBook = new addBookToLibrary(
    currentTitle,
    currentAuthor,
    currentPages,
    currentStatus,
    currentMarker,
  );
}
function Book(title, author, pages, status, marker) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.status = status;
  this.marker = marker;
  this.id = crypto.randomUUID();
}
function addBookToLibrary(title, author, pages, status, marker) {
  const book = new Book(title, author, pages, status, marker);
  arrLibrary.push(book);
}
addBookToLibrary("De Zero A Um", "Peter Thiel", 215, "red");
console.log(library);
