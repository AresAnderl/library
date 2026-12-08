"strict mode";

const booksContainer = document.querySelector(".library");
const newBookInfo = document.querySelector(".add-book");

// Info to create new objects
const bookName = document.querySelector("#book-name");
const bookAuthor = document.querySelector("#book-author");
const bookYear = document.querySelector("#book-year");
const bookPages = document.querySelector("#book-pages");
const bookRead = document.querySelector("#book-Read");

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
  const lenght = library.lenght;
  for (let i = 0; i < 3; i++) {
    appendNewBook(library[i]);
    console.log("book added");
  }
};

// separate logic in order to rehuse this when appending new book
const appendNewBook = function (library) {
  const html = ` 
        <tr>
            <td>${library.name}</td>
            <td>${library.author}</td>
            <td>${library.year}</td>
            <td>${library.pages}</td>
            <td>${library.read ? "read" : "not read yet"}</td>
        </tr>
            `;

  booksContainer.innerHTML += html;
};

// event listener to gather data from book form

newBookInfo.addEventListener("click", (e) => {
  e.preventDefault();
  const html = ` 
        <tr>
            <td>${bookName.value}</td>
            <td>${bookAuthor.value}</td>
            <td>${bookYear.value}</td>
            <td>${bookPages.value}</td>
            <td>${bookRead ? "read" : "not read yet"}</td>
        </tr>
            `;

  booksContainer.innerHTML += html;
});

// read inputs and delete afterwards

const book1 = new Book("1984", "George Orwell", "1950", "2000", true);
const book2 = new Book("1984", "George Orwell", "1950", "2000", true);
const book3 = new Book("1984", "George Orwell", "1950", "2000", false);

addBookToLibrary(book1);
addBookToLibrary(book2);
addBookToLibrary(book3);

console.log(allBooks);
createLibrary(allBooks);
