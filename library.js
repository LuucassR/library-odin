const myLibrary = [];
const addBookButton = document.querySelector(".addBookButton");
const formContainer = document.querySelector(".formForBook");
const submitButton = document.querySelector(".submitForm");
const libraryDiv = document.querySelector(".cards");

addBookButton.addEventListener("click", () => {
  formContainer.classList.toggle("active");
});

// Constructor de libro
function Book(title, author, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

// Añadir libro al array
function addBookToLibrary(book) {
  myLibrary.push(book);
  renderBookCard(book);
}

// Crear la card en el DOM
function renderBookCard(book) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.id = book.id;

  card.innerHTML = `
    <p class="title">${book.title}</p>
    <p class="author">${book.author}</p>
    <p class="pages">${book.pages} pages</p>
    <p class="readed">${book.read ? "Read" : "Not read yet"}</p>
    <button class="deleteCard">Delete</button>
  `;

  // Botón de eliminar con animación
  const deleteButton = card.querySelector(".deleteCard");
  deleteButton.addEventListener("click", () => {
    card.classList.add("removing");
    setTimeout(() => card.remove(), 300);
    // También podrías eliminarlo de myLibrary si quieres mantener sincronizado
  });

  libraryDiv.appendChild(card);
}

// Evento submit del form
submitButton.addEventListener("click", (event) => {
  event.preventDefault();

  const title = document.querySelector("#title").value;
  const author = document.querySelector("#author").value;
  const pages = document.querySelector("#pages").value;
  const read = document.querySelector('input[name="read"]:checked').value === "yes";

  const newBook = new Book(title, author, pages, read);
  addBookToLibrary(newBook);

  // Limpiar el form
  document.querySelector("form").reset();
  formContainer.classList.remove("active");
});
