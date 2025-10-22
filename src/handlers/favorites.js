import { quoteFavoriteBtn, removeFavoriteQuote } from '../../index.js';


function toggleFavoriteCard(quote, container) {
  quote.isFavorite 
  ? showFavoriteCard(quote, container) 
  : removeFavoriteCard(quote.id);
}

// Функция toggleFavoriteIcon изменяет иконку кнопки добавления в избранное в зависимости от того, является ли цитата избранной.
function toggleFavoriteBtnIcon() {
  const btn = quoteFavoriteBtn
  if (btn.classList.contains('fa-solid')) {
    btn.classList.remove('fa-solid');
    btn.classList.add('fa-regular');
  } else if (btn.classList.contains('fa-regular')) {
    btn.classList.remove('fa-regular')
    btn.classList.add('fa-solid')
  }
}

function showFavoriteBtn(isFavorite) {
  const btn = quoteFavoriteBtn
  if (btn.style.display === 'none') btn.style.display = 'inline-block';
  btn.classList.toggle('fa-solid', isFavorite)
  btn.classList.toggle('fa-regular', !isFavorite)
}

function hideFavoriteBtn() {
  quoteFavoriteBtn.style.display = 'none';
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
  removeButton.addEventListener('click', () => removeFavoriteQuote(id));
}

function removeFavoriteCard(id) {
  const card = document.querySelector(`[data-favorite-quote-id="${id}"]`);
  if (card) card.remove();
}

export { 
  toggleFavoriteCard, 
  hideFavoriteBtn,
  removeFavoriteCard,
  showFavoriteCard, 
  toggleFavoriteBtnIcon, 
  showFavoriteBtn };
