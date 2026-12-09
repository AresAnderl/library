"use strict";

const booksContainer = document.querySelector(".library");

// Info to create new objects
const newBookBtn = document.querySelector(".display-book-form");
const bookForm = document.querySelector(".book-form");

const formContainer = document.querySelector(".form-container");

let isFormOnPage = false;

const allBooks = [];

const Book = function (name, author, year, pages, read) {
  this.name = name;
  this.author = author;
  this.year = year;
  this.pages = pages;
  this.read = read;
  this.id = crypto.randomUUID();
};

const addBookToLibrary = function (book) {
  allBooks.push(book);
};

//when page loads create library in local storage
const createLibrary = function (library) {
  const length = library.length;
  for (let i = 0; i < length; i++) {
    appendNewBook(library[i]);
    console.log("book added");
  }
};

// separate logic in order to rehuse this when appending new book
const appendNewBook = function (library) {
  const html = ` 
  <tr class="${library.id}">
  <td>${library.name}</td>
  <td>${library.author}</td>
  <td>${library.year}</td>
  <td>${library.pages}</td>
  <td><button class="status">${library.read || library.read ? "read" : "not read yet"}</button></td>
  <td><button class="delete" >Delete Book</button></td>
  </tr>
  `;

  booksContainer.insertAdjacentHTML("beforeend", html);
};

// event listener to gather data from book form

bookForm.addEventListener("click", (e) => {
  // select elements

  const createNewBook = e.target.closest(".add-book");

  if (!createNewBook) {
    return;
  }

  const bookName = document.querySelector("#book-name");
  const bookAuthor = document.querySelector("#book-author");
  const bookYear = document.querySelector("#book-year");
  const bookPages = document.querySelector("#book-pages");
  const bookRead = document.querySelector("#book-status");

  console.log("book addeed");
  const newBook = new Book(
    bookName.value,
    bookAuthor.value,
    bookYear.value,
    bookPages.value,
    bookRead.checked,
  );
  // read inputs and delete afterwards
  addBookToLibrary(newBook);
  appendNewBook(newBook);
  bookName.value = "";
  bookAuthor.value = "";
  bookPages.value = "";
  bookYear.value = "";
  bookRead.checked = false;

  // close form and change isFormActive to false
  const formDiv = e.target.closest(".added-form");
  console.log(formDiv);
  formDiv.remove();
  isFormOnPage = false;
});

// toggle between addButton and form:

const addBookForm = function () {
  if (isFormOnPage) {
    return;
  }

  const form = ` 
          <div class="added-form">
            <div>
                <label for="book-name">Book Name</label>
                <input type="text" name="" id="book-name">
            </div>
            <div>
                <label for="book-author">Author</label>
                <input type="text" name="" id="book-author">
            </div> 
            <div>
                <label for="book-year">Release year</label>
                <input type="number" name="" id="book-year">
            </div>
            <div>
                <label for="book-pages">Total pages</label>
                <input type="number" name="" id="book-pages">
            </div>
            <div>
                <label for="book-status">Read?</label>
                <input type="checkbox" name="" id="book-status" >
            </div>
            <button type="submit" class="add-book">
                Add New Book
            </button>
          </div>

    `;

  bookForm.insertAdjacentHTML("afterbegin", form);
  isFormOnPage = true;
};

const deleteBook = function (e) {
  const deleteBtn = e.target.closest(".delete");
  if (!deleteBtn || !booksContainer.contains(deleteBtn)) return;

  const row = deleteBtn.closest("tr");
  if (!row) return;

  const bookId = row.className;
  const index = allBooks.findIndex((book) => book.id === bookId);
  if (index !== -1) {
    allBooks.splice(index, 1);
  }
  row.remove();
};

const changeStatus = function (e) {
  const status = e.target.closest(".status");
  if (status.textContent === "read") {
    status.textContent = "not read yet";
  } else {
    status.textContent = "read";
  }
};

newBookBtn.addEventListener("click", addBookForm);
booksContainer.addEventListener("click", deleteBook);
booksContainer.addEventListener("click", changeStatus);

const book1 = new Book("1984", "George Orwell", "1950", "2000", true);
const book2 = new Book("1984", "George Orwell", "1950", "2000", true);
const book3 = new Book("1984", "George Orwell", "1950", "2000", false);

addBookToLibrary(book1);
addBookToLibrary(book2);
addBookToLibrary(book3);

console.log(allBooks);
createLibrary(allBooks);
