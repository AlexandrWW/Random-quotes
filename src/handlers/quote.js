import { generateRandomInt } from '../utils/math.js';
import { handleFavorite } from './favorites.js';


// Функция generateAndDisplayRandomQuote генерирует случайную цитату и отображает ее на странице.
function handleQuote(quotes, favoriteQuotes, setCurrentQuote) {
  const randomQuote = choseRandomQuote(quotes);
  if (favoriteQuotes.find(quote => quote.id === randomQuote.id)) {
    randomQuote.isFavorite = true
  }
  setCurrentQuote(randomQuote);
  displayQuote(randomQuote);
}

// Функция displayQuote отображает цитату и автора на странице, а также показывает кнопку добавления в избранное с правильной иконкой.
function displayQuote(quote) {
  const { id, text, author, isFavorite } = quote;
  const quoteElement = document.getElementById('quote');
  const quoteTextElement = document.getElementById('quote-text');
  const quoteAuthorElement = document.getElementById('quote-author');
  // Current quote will have data-current-quote-id attribute
  quoteElement.dataset.currentQuoteId = id; 
  quoteTextElement.textContent = `"${text}"`;
  quoteAuthorElement.textContent = author;
  handleFavorite(isFavorite);

}

// Функция choseRandomQuote выбирает случайную цитату из массива quotes и возвращает ее.
function choseRandomQuote(quotes) {
  const randomIndex = generateRandomInt(quotes.length);
  return quotes[randomIndex];
}

function findQuoteById(quotes, id) {
  return quotes.find(quote => quote.id === id);
}

export { handleQuote, displayQuote, findQuoteById };