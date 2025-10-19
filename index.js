import quotes from '../src/data/quotes.js';
import {handleQuote} from './src/handlers/quote.js';

let currentQuote = null;

function setCurrentQuote(quote) {
  currentQuote = quote;
}


const generateBth = document.getElementById('generate-bth');
generateBth.addEventListener('click', () => handleQuote(quotes, setCurrentQuote));

export { currentQuote };