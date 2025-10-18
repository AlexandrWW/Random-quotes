
// Функция toggleFavoriteIcon изменяет иконку кнопки добавления в избранное в зависимости от того, является ли цитата избранной.
function toggleFavoriteIcon(isFavorite, el) {
  el.classList.toggle('fa-solid', isFavorite);
  el.classList.toggle('fa-regular', !isFavorite);
}


// Функция showFavoriteCard создает карточку с цитатой и автором, добавляя ее в контейнер для избранных цитат.
function showFavoriteCard(quote, author, container) {
  const favoriteCard = document.createElement('div');
  favoriteCard.classList.add('favorite-card');
  favoriteCard.innerHTML = `
  <p>${quote}</p>
  <p class="author">${author}</p>
  `;
  container.appendChild(favoriteCard);
}

// Функция hideFavoriteCard удаляет карточку с цитатой из контейнера для избранных цитат.
function hideFavoriteCard(quote) {
    const favoriteCards = document.querySelectorAll('.favorite-card');
    favoriteCards.forEach((card) => {
      if (card.textContent.includes(quote)) {
        card.remove();
      }
      });
}

export { 
  toggleFavoriteIcon,
  showFavoriteCard,
  hideFavoriteCard, 
};