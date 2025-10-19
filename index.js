import {handleQuote} from './src/handlers/quote.js';

const generateBth = document.getElementById('generate-bth');
generateBth.addEventListener('click', handleQuote);

