import {currentQuote} from '../../index.js';

const favoritesContainer = document.getElementById('favorites-container');
const favoriteBtn = document.getElementById('favorite-btn');
favoriteBtn.addEventListener('click', () => toggleFavorite(currentQuote, favoriteBtn, favoritesContainer));

hideBtn(favoriteBtn);

function toggleFavorite(quote, btn, container) {
  quote.isFavorite = !quote.isFavorite;
  const { text, author, isFavorite } = quote;
  toggleFavoriteBtnIcon(isFavorite, btn);

  if (isFavorite) {
    showFavoriteCard(text, author, container);
  } else {
    hideFavoriteCard(text);
  }
}

function handleFavorite(isFavorite){
  showBtn(favoriteBtn);
  toggleFavoriteBtnIcon(isFavorite, favoriteBtn);
}

// Функция toggleFavoriteIcon изменяет иконку кнопки добавления в избранное в зависимости от того, является ли цитата избранной.
function toggleFavoriteBtnIcon(isFavorite, el) {
  el.classList.toggle('fa-solid', isFavorite);
  el.classList.toggle('fa-regular', !isFavorite);
}

function showBtn(btn){
  btn.style.display = 'inline-block';
}

function hideBtn(btn){
  btn.style.display = 'none';
}


// Функция showFavoriteCard создает карточку с цитатой и автором, добавляя ее в контейнер для избранных цитат.
function showFavoriteCard(text, author, container) {
  const favoriteCard = document.createElement('div');
  favoriteCard.classList.add('favorite-card');
  favoriteCard.innerHTML = `
  <p>${text}</p>
  <p class="author">${author}</p>
  `;
  container.appendChild(favoriteCard);
}

// Функция hideFavoriteCard удаляет карточку с цитатой из контейнера для избранных цитат.
function hideFavoriteCard(text) {
    const favoriteCards = document.querySelectorAll('.favorite-card');
    favoriteCards.forEach((card) => {
      if (card.textContent.includes(text)) {
        card.remove();
      }
      });
}

export {handleFavorite};
