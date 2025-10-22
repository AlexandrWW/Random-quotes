import quotes from '../src/data/quotes.js';
import { displayCurrentQuote } from './src/handlers/currentQuote.js';
import { hideFavoriteBtn, showFavoriteCard, toggleFavoriteCard, showFavoriteBtn, removeFavoriteCard, } from './src/handlers/favorites.js';
import { localStorageSetItem, localStorageGetItem } from './src/utils/localStorage.js';
import { getRandomQuote } from './src/handlers/randomQuote.js';
import { removeObjectFromArrayById } from './src/utils/array.js';

const CURRENT_QUOTE_KEY = 'currentQuote'
const FAVORITE_QUOTES_KEY = 'favoriteQuotes'

const randomQuoteBtn = document.getElementById('random-quote-bth');
const favoritesContainer = document.getElementById('favorites-container');
const quoteFavoriteBtn = document.getElementById('quote-favorite-btn');

let currentQuote = null;
const favoriteQuotes = [];


  function removeFavoriteQuote(id){

    if (currentQuote.id === id) {
    toggleCurrentQuote()
    } else {
      removeObjectFromArrayById(favoriteQuotes, id);
      removeFavoriteCard(id);
      // const currentQuote = document.querySelector('[data-current-quote-id]')
      // const currentQuoteId = currentQuote.dataset.currentQuoteId;
      localStorageSetItem(FAVORITE_QUOTES_KEY, favoriteQuotes);
    }
  }

function toggleCurrentQuote() {
    currentQuote.isFavorite = !currentQuote.isFavorite;
    showFavoriteBtn(currentQuote.isFavorite);
    localStorageSetItem(CURRENT_QUOTE_KEY, currentQuote);

    if (currentQuote.isFavorite) {
      favoriteQuotes.push({...currentQuote});
    } else {
        removeObjectFromArrayById(favoriteQuotes, currentQuote.id);
      }
    toggleFavoriteCard(currentQuote, favoritesContainer);
    localStorageSetItem(FAVORITE_QUOTES_KEY, favoriteQuotes);
}


function setCurrentQuote(quote) {
  currentQuote = {...quote};
  currentQuote.isFavorite = !!favoriteQuotes.find(
    favoriteQuote => favoriteQuote.id === currentQuote.id
  );

  displayCurrentQuote(currentQuote);
  showFavoriteBtn(currentQuote.isFavorite);
  }
hideFavoriteBtn(quoteFavoriteBtn);
quoteFavoriteBtn.addEventListener('click', toggleCurrentQuote)
randomQuoteBtn.addEventListener('click', () => setCurrentQuote(getRandomQuote())
);

// Функция init инициализирует приложение при загрузке страницы, загружая текущую цитату из localStorage, если она там есть.
function init() {
    const favoriteQuotesFromStorage = localStorageGetItem(FAVORITE_QUOTES_KEY)
  if(favoriteQuotesFromStorage){
  favoriteQuotesFromStorage.forEach(quote => {
    favoriteQuotes.push(quote)
    showFavoriteCard(quote, favoritesContainer)
  });
}

  const currentQuoteFromStorage = localStorageGetItem(CURRENT_QUOTE_KEY);
  if (currentQuoteFromStorage) {
    setCurrentQuote(currentQuoteFromStorage);
  }
}

window.addEventListener('load', init);

export { quoteFavoriteBtn, removeFavoriteQuote };
