let arrLibrary = [];
let currentBook;
let currentTitle;
let currentAuthor;
let currentPages;
let currentId;
let currentStatus;
let currentMarker;
let currentDescription;

const library = document.getElementById("library");
const bookTitle = document.getElementById("form-title");
const bookAuthor = document.getElementById("form-author");
const bookPages = document.getElementById("form-number");
const bookStatus = document.getElementById("form-status");
const bookMarker = document.getElementById("form-marker");
const bookDescription = document.getElementById("form-description");
const form = document.querySelector("form");
const dialog = document.getElementById("formDialog");
const removeBtn = document.getElementById("remove-button");

document.getElementById("openBtn").addEventListener("click", () => {
  dialog.showModal();
});
document.getElementById("closeDialogBtn").addEventListener("click", () => {
  form.reset();
  dialog.close();
});
library.addEventListener("click", (event) => {
  if (event.target.matches(".status-button")) {
    if (event.target.textContent === "Unread") {
      event.target.textContent = "Reading";
      event.target.classList.replace("red-status", "orange-status");
    } else if (event.target.textContent === "Reading") {
      event.target.textContent = "Read";
      event.target.classList.replace("orange-status", "green-status");
    } else if (event.target.textContent === "Read") {
      event.target.textContent = "Unread";
      event.target.classList.replace("green-status", "red-status");
    }
  } else if (event.target.matches(".card")) {
    if (event.target.classList.contains("blue-border")) {
      event.target.classList.replace("blue-border", "red-border");
    } else if (event.target.classList.contains("red-border")) {
      event.target.classList.replace("red-border", "yellow-border");
    } else if (event.target.classList.contains("yellow-border")) {
      event.target.classList.replace("yellow-border", "green-border");
    } else if (event.target.classList.contains("green-border")) {
      event.target.classList.replace("green-border", "purple-border");
    } else if (event.target.classList.contains("purple-border")) {
      event.target.classList.replace("purple-border", "orange-border");
    } else if (event.target.classList.contains("orange-border")) {
      event.target.classList.replace("orange-border", "blue-border");
    }
  } else if (event.target.matches("#remove-button")) {
    removeArrBook(event.target);
    event.target.closest(".card").remove();
  }
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  createCard();
  form.reset();
  dialog.close();
});
document.getElementById("theme-switcher").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

function removeArrBook(el) {
  let selectedBookId = el.parentElement.children[6].textContent;
  let filteredLibrary = arrLibrary.filter((book) => {
    return book.id != selectedBookId;
  });
  arrLibrary = filteredLibrary;
  console.log(arrLibrary);
}
function removeGreetings() {
  if (library.firstElementChild.classList.contains("welcomeCard"))
    library.removeChild(library.firstElementChild);
}
function statusColor(button) {
  if (currentStatus === "Unread") {
    button.classList.toggle("red-status");
  } else if (currentStatus === "Read") {
    button.classList.toggle("green-status");
  } else if (currentStatus === "Reading") {
    button.classList.toggle("orange-status");
  }
}
function markerColor(container) {
  if (currentMarker === "blue(default)") {
    container.classList.add("blue-border");
  } else if (currentMarker === "red") {
    container.classList.add("red-border");
  } else if (currentMarker === "yellow") {
    container.classList.add("yellow-border");
  } else if (currentMarker === "green") {
    container.classList.add("green-border");
  } else if (currentMarker === "purple") {
    container.classList.add("purple-border");
  } else if (currentMarker === "orange") {
    container.classList.add("orange-border");
  }
}
function createCard() {
  currentTitle = bookTitle.value;
  currentAuthor = bookAuthor.value;
  currentPages = bookPages.value;
  currentStatus = bookStatus.value;
  currentMarker = bookMarker.value;
  currentDescription = bookDescription.value;
  addBookToLibrary(
    currentTitle,
    currentAuthor,
    currentPages,
    currentStatus,
    currentMarker,
    currentDescription,
  );
  const container = document.createElement("div");
  const img = document.createElement("img");
  const title = document.createElement("p");
  const author = document.createElement("p");
  const pages = document.createElement("p");
  const statusButton = document.createElement("button");
  const description = document.createElement("p");
  const hiddenId = document.createElement("p");
  statusColor(statusButton);
  container.append(img);
  container.append(title);
  container.append(author);
  container.append(pages);
  container.append(description);
  container.append(statusButton);
  container.append(hiddenId);
  img.setAttribute("src", "./assets/icons/cross.svg");
  img.setAttribute("alt", "remove book");
  img.setAttribute("title", "Remove Book");
  img.setAttribute("id", "remove-button");
  title.textContent = `Book: ${currentTitle}`;
  author.textContent = `Author: ${currentAuthor}`;
  pages.textContent = `Number of pages: ${currentPages}`;
  description.textContent = currentDescription;
  description.classList.add("description");
  statusButton.textContent = currentStatus;
  statusButton.classList.add("status-button");
  hiddenId.textContent = currentId;
  hiddenId.classList.toggle("hidden-id");
  container.classList.add("card");
  markerColor(container);
  library.append(container);
  removeGreetings();
}
function Book(title, author, pages, status, marker, description) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.status = status;
  this.marker = marker;
  this.description = description;
  this.id = crypto.randomUUID();
}
function addBookToLibrary(title, author, pages, status, marker, description) {
  const book = new Book(title, author, pages, status, marker, description);
  currentId = book.id;
  arrLibrary.push(book);
}

if (library.firstElementChild === null) {
  const welcomeDiv = document.createElement("div");
  const introDiv = document.createElement("p");
  const infoDiv = document.createElement("p");
  welcomeDiv.classList.add("welcomeCard");
  introDiv.textContent =
    "Welcome to The Glacial Arquive, a cold and safe place to store your books.";
  infoDiv.textContent = "To start press the '+' button and add some books!";
  library.append(welcomeDiv);
  welcomeDiv.append(introDiv);
  welcomeDiv.append(infoDiv);
}
