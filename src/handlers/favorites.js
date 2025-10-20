import { quoteFavoriteBtn } from '../../index.js';


function toggleFavorite(quote, btn, container) {
  quote.isFavorite = !quote.isFavorite;
  toggleFavoriteBtnIcon(quote.isFavorite, btn);
  // quote.isFavorite 
  // ? showFavoriteCard(quote, container) 
  // : hideFavoriteCard(quote.id);
  if (quote.isFavorite) {
    showFavoriteCard(quote, container);
  } else {
    removeFavoriteCard(quote.id);
  }
}

function handleFavorite(isFavorite) {
  showFavoriteBtn();
  toggleFavoriteBtnIcon(isFavorite);
}

// Функция toggleFavoriteIcon изменяет иконку кнопки добавления в избранное в зависимости от того, является ли цитата избранной.
function toggleFavoriteBtnIcon(isFavorite) {
  quoteFavoriteBtn.classList.toggle('fa-solid', isFavorite);
  quoteFavoriteBtn.classList.toggle('fa-regular', !isFavorite);
}

function showFavoriteBtn() {
  quoteFavoriteBtn.style.display = 'inline-block';
}

function hideFavoriteBtn() {
  quoteFavoriteBtn.style.display = 'none';
}

  function removeFavoriteQuote(quote){
    quote.isFavorite = false;
    removeFavoriteCard(quote.id);
    const currentQuote = document.querySelector('[data-current-quote-id]')
    console.log(currentQuote);
    const currentQuoteId = currentQuote.dataset.currentQuoteId;
    if (currentQuoteId === quote.id) {
      toggleFavoriteBtnIcon(quote.isFavorite);
    }
  }

function showFavoriteCard(quote, container) {
  const { id, text, author } = quote;
  const favoriteCard = document.createElement('div');
  favoriteCard.classList.add('favorite-card');
  favoriteCard.dataset.favoriteQuoteId = id;
  favoriteCard.innerHTML = `
  <div class="favorite-card-content">
  <p>${text}</p>
  <p class="favorite-card-author">${author}</p>
  </div>
  <button class="btn btn-danger">Remove from favorites<i class="fas fa-trash" id="remove-icon"></i></button> 
  `;
  container.appendChild(favoriteCard);
  const removeButton = favoriteCard.querySelector('.btn-danger');
  removeButton.addEventListener('click', () => removeFavoriteQuote(quote));
}

function removeFavoriteCard(id) {
  const card = document.querySelector(`[data-favorite-quote-id="${id}"]`);
  if (card) {
    card.remove();
  };
}

export { handleFavorite, toggleFavorite, hideFavoriteBtn };
  