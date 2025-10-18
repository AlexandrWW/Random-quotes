import quotes from './quotes.js';

const quoteElement = document.getElementById('quote');
const quoteAuthorElement = document.getElementById('quote-author');
const generateBth = document.getElementById('generate-bth');
// quoteElement наследует все методы и свойства HTMLElement, так как является его экземпляром.
// Аналагично, generateBth наследует все методы и свойства HTMLElement.

function generateRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  const {quote, author} = randomQuote;
  quoteElement.textContent = quote;
  quoteAuthorElement.textContent = author;
  // С помощью точечной нотации мы обращаемся к свойству textContent объекта quoteElement которому наследуется от HTMLElement, 
  // чтобы установить текстовое содержимое элемента. А затем присваиваем ему значение randomQuote.
}
// Парралелепипед с синей иконкой показывает свойство, а розовый кубик - метод.

generateBth.addEventListener('click', generateRandomQuote);
// Благодаря такому наследованию мы можем вызвать метод addEventListener на элементе generateBth, чтобы добавить обработчик события клика.

// generateRandomQuote();
// При загрузке страницы сразу отображаем случайную цитату.
