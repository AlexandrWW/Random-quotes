import { generateRandomInt } from '../utils/math.js';
import { handleFavorite } from './favorites.js';


// Функция generateAndDisplayRandomQuote генерирует случайную цитату и отображает ее на странице.
function handleQuote(quotes, setCurrentQuote) {
  const randomQuote = choseRandomQuote(quotes);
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

export { handleQuote };