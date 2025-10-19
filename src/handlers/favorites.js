import { favoriteBtn } from '../../index.js';


function toggleFavorite(quote, btn, container) {
  quote.isFavorite = !quote.isFavorite;
  toggleFavoriteBtnIcon(quote.isFavorite, btn);
// quote.isFavorite 
// ? showFavoriteCard(quote, container) 
// : hideFavoriteCard(quote.id);
  if (quote.isFavorite) {
    showFavoriteCard(quote, container);
  } else {
    hideFavoriteCard(quote.id);
  }
}

function handleFavorite(isFavorite) {
  showFavoriteBtn(favoriteBtn);
  toggleFavoriteBtnIcon(isFavorite, favoriteBtn);
}

// Функция toggleFavoriteIcon изменяет иконку кнопки добавления в избранное в зависимости от того, является ли цитата избранной.
function toggleFavoriteBtnIcon(isFavorite, el) {
  el.classList.toggle('fa-solid', isFavorite);
  el.classList.toggle('fa-regular', !isFavorite);
}

function showFavoriteBtn(btn) {
  btn.style.display = 'inline-block';
}

function hideFavoriteBtn(btn) {
  btn.style.display = 'none';
}


// Функция showFavoriteCard создает карточку с цитатой и автором, добавляя ее в контейнер для избранных цитат.
function showFavoriteCard(quote, container) {
  const { id, text, author } = quote;
  const favoriteCard = document.createElement('div');
  favoriteCard.classList.add('favorite-card');
  favoriteCard.dataset.quoteId = id;
  favoriteCard.innerHTML = `
  <p>${text}</p>
  <p class="author">${author}</p>
  `;
  container.appendChild(favoriteCard);
}

// Функция hideFavoriteCard удаляет карточку с цитатой из контейнера для избранных цитат.
function hideFavoriteCard(id) {
  const card = document.querySelector(`.favorite-card[data-quote-id="${id}"]`);
  // card && card.remove();
  if (card) {
    card.remove();
  };
}

export { handleFavorite, toggleFavorite, hideFavoriteBtn };
