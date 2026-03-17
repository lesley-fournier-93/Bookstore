function getHeader() {
  return `
    <div class="ct-container">
        <div class="ct-header">
          <a href="index.html">
            <img id="favicon" src="./assets/icon/book.png" alt="favicon" />
            <div class="header-text">
              <h1 id="DA">DA</h1>
              <h2 id="text">Bookstore</h2>
              <h3>- get your book here</h3>
            </div>
          </a>
        </div>
      </div> 
    `;
}

function getFooter() {
  return `
    <div class="ct-container">
        <div class="ct-footer">
          <a href="index.html">
            <img id="favicon" src="./assets/icon/book.png" alt="favicon" />
          </a>
          <div class="socialmedia">
            <a href="https://www.facebook.com" target="_blank"
              ><img src="./assets/icon/facebook_white.png" alt="Facebook"
            /></a>
            <a href="https://www.instagram.com" target="_blank"
              ><img src="./assets/icon/instagram_white.png" alt="Instagram"
            /></a>
            <a href="https://www.twitter.com" target="_blank"
              ><img src="./assets/icon/twitter_white.png" alt="Twitter"
            /></a>
          </div>
        </div>
      </div>
    `;
}

function createBookTemplate(indexBook, Book) {
  return `
    <div class="book-card book-card-top id="book${indexBook}">
        <h2 class="book-title">${Book.name}</h2>
        <hr />
        <div class="book-image">
          <img src="./assets/img/book.png" alt="Buch Cover" />
        </div>
        <hr />
        <div class="book-info">
          <div class="top">
            <p class="price">${Book.price} €</p>
            <div class="like-container">
              <div id="updateLikeCount${indexBook}">
              <p class="likes">${Book.likes}</p>
            </div>
                    <button id="likeButton${indexBook}" class="heart" onclick="updateLikeCount(${indexBook}); toggleHeart(${indexBook});">
                        <img id="heartImage${indexBook}" class="heart-default" src="${heartImageDefault}" alt="Herz" />
                    </button>

            </div>
          </div>
          <ul>
            <li>
              <span class="key bookInfo"><strong>Author</strong></span
              ><span class="value info">: ${Book.author}</span>
            </li>
            <li>
              <span class="key bookInfo"><strong>Erscheinungsjahr</strong></span
              ><span class="value info">: ${Book.publishedYear}</span>
            </li>
            <li>
              <span class="key bookInfo"><strong>Genre</strong></span
              ><span class="value info">: ${Book.genre}</span>
            </li>
          </ul>
        </div>
        <hr />
        <div class="comments-section">
          <h3>Kommentare:</h3>
          <div id="comments">
            ${generateCommentHTML(indexBook)}
          </div>
        </div>
        <div class="comment_field">
          <input id="input${indexBook}" type="text" placeholder="Schreibe dein Kommentar ..." />
          <button onclick="postComment(${indexBook})">
            <img src="./assets/icon/paper-plane.png" alt="Papierflieger" />
          </button>
        </div>
      </div>
    `;
}
