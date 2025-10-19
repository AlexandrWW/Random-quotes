import quotes from '../data/quotes.js';
import { generateRandomInt } from '../utils.js';
import {handleFavorite,} from './favorites.js';

let currentQuote = null;

// Функция generateAndDisplayRandomQuote генерирует случайную цитату и отображает ее на странице.
function handleQuote() {
  const randomQuote = choseRandomQuote(quotes);
  currentQuote = randomQuote;
  displayQuote(randomQuote);
}

// Функция displayQuote отображает цитату и автора на странице, а также показывает кнопку добавления в избранное с правильной иконкой.
function displayQuote(quote) {
  const {text, author, isFavorite} = quote;
  const quoteElement = document.getElementById('quote');
  const quoteAuthorElement = document.getElementById('quote-author');
  quoteElement.textContent = text;
  quoteAuthorElement.textContent = author;
  handleFavorite(isFavorite);

}

// Функция choseRandomQuote выбирает случайную цитату из массива quotes и возвращает ее.
function choseRandomQuote(quotes) {
  const randomIndex = generateRandomInt(quotes.length);
  return quotes[randomIndex];
}

export {handleQuote, currentQuote};