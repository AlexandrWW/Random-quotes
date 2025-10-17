const quotes = [
  'The only way do go great workis to love what you do. - Steve Jobs',
  'Innovation distinguishes between a leader and a follower . - Steve Jobs',
  'Time is a limited, so don\'t waste is living someone else is life. - Steve Jobs',
];

const quoteElement = document.getElementById('quote');
const generateBth = document.getElementById('generate-bth');
// quoteElement наследует все методы и свойства HTMLElement, так как является его экземпляром.
// Аналагично, generateBth наследует все методы и свойства HTMLElement.

function generateRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  quoteElement.textContent = randomQuote;
}
// Парралелепипед с синей иконкой показывает свойство, а розовый кубик - метод.

generateBth.addEventListener('click', generateRandomQuote);
// Благодаря такому наследованию мы можем вызвать метод addEventListener на элементе generateBth, чтобы добавить обработчик события клика.

generateRandomQuote();
// При загрузке страницы сразу отображаем случайную цитату.
