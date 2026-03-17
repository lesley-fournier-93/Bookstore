const heartImageDefault = "./assets/icon/heart-white.svg";
const heartImageFilled = "./assets/icon/heart-red.svg";

function init() {
  loadStorageData();
  renderHeader();
  renderFooter();
  renderPage();
}

function renderHeader() {
  element = document.getElementById("header");
  element.classList.add("section");
  element.innerHTML = getHeader();
}

function renderFooter() {
  element = document.getElementById("footer");
  element.classList.add("section");
  element.innerHTML = getFooter();
}

function renderPage() {
  let contentRef = document.getElementById("ct-book");
  contentRef.innerHTML = "";

  for (let indexBook = 0; indexBook < books.length; indexBook++) {
    const Book = books[indexBook];
    contentRef.innerHTML += createBookTemplate(indexBook, Book);
  }
}

function updateLikeCount(indexBook) {
  let likeCountRef = document.getElementById(`updateLikeCount${indexBook}`);
  let heartRef = document.getElementById(`heartImage${indexBook}`);

  let counts = books[indexBook].likes;
  let liked = books[indexBook].liked;

  if (liked) {
    counts--;
    liked = false;
  } else {
    counts++;
    liked = true;
  }

  books[indexBook].liked = liked;
  books[indexBook].likes = counts;

  if (likeCountRef) {
    likeCountRef.innerHTML = counts;
  }

  if (heartRef) {
    heartRef.src = liked ? heartImageFilled : heartImageDefault;
  }

  saveStorageData();
}

function toggleHeart(indexBook) {
  let heartRef = document.getElementById(`heartImage${indexBook}`);
  let liked = books[indexBook].liked;

 
  if (liked) {
    heartRef.src = heartImageFilled;
  } else {
    heartRef.src = heartImageDefault; 
  }
}

function generateCommentHTML(indexBook) {
  let commentHTML = "";
  for (
    let indexComment = 0;
    indexComment < books[indexBook].comments.length;
    indexComment++
  ) {
    const element = books[indexBook].comments[indexComment];
    commentHTML += `<div class="comments"><p class="commentElement key bookInfo">${element.name}</p><p class="commentElement value info">: ${element.comment}</p></div>`;
  }
  return commentHTML;
}

function postComment(indexBook) {
  let commentInput = document.getElementById(`input${indexBook}`);
  let inputText = commentInput.value.trim();

  if (inputText) {
    books[indexBook].comments.unshift({ name: "Lesley", comment: inputText });
    saveStorageData();
    renderPage();
    commentInput.value = "";
  } else {
    alert("Bitte geben Sie einen Kommentar ein.");
  }
}
