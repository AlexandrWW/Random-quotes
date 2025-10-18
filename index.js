import quotes from './src/quotes.js';
import { generateRandomInt } from './src/utils.js';
import { 
  toggleFavoriteIcon, 
  showFavoriteCard, 
  hideFavoriteCard,
} from './src/favoritesHandler.js';

const quoteElement = document.getElementById('quote');
const quoteAuthorElement = document.getElementById('quote-author');
const generateBth = document.getElementById('generate-bth');
const toggleFavoriteBtn = document.getElementById('toggle-favorite-btn');
const favoritesContainer = document.getElementById('favorites-container');

let currentQuoteIndex;


function generateRandomQuote() {
  const randomIndex = generateRandomInt(quotes.length);
  const randomQuote = quotes[randomIndex];
  const {quote, author} = quotes[randomIndex];
  currentQuoteIndex = randomIndex
  quoteElement.textContent = quote;
  quoteAuthorElement.textContent = author;
toggleFavoriteIcon(randomQuote.isFavorite, toggleFavoriteBtn);
  toggleFavoriteBtn.style.display = 'inline-block';
}


function toggleFavorite() {
  const currentQuote = quotes[currentQuoteIndex];
  currentQuote.isFavorite = !currentQuote.isFavorite;
  toggleFavoriteIcon(currentQuote.isFavorite, toggleFavoriteBtn);

  if (currentQuote.isFavorite) {
    showFavoriteCard(
      currentQuote.quote, 
      currentQuote.author, 
      favoritesContainer,
    );
  } else {
    hideFavoriteCard(currentQuote.quote);
  }
}

// generateRandomQuote функция позволяет сгенерировать случайную цитату из массива quotes и отобразить ее на странице.
generateBth.addEventListener('click', generateRandomQuote);

// toggleFavorite меняет статус избранной цитаты и обновляет интерфейс соответственно.
toggleFavoriteBtn.addEventListener('click', toggleFavorite);


// generateRandomQuote()
