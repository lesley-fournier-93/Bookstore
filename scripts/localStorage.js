function saveStorageData() {
  localStorage.setItem("books", JSON.stringify(books));
}

function loadStorageData() {
  if (localStorage.getItem("books")) {
    books = JSON.parse(localStorage.getItem("books"));
  }
}
