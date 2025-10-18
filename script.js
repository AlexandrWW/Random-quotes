const quotes = [
  {quote: 'The only way to do great work is to love what you do.', 
    author: 'Steve Jobs'},
  {quote: 'Innovation distinguishes between a leader and a follower.', 
    author: 'Steve Jobs'},
  {quote: 'Your time is limited, so don\'t waste it living someone else\'s life.', 
    author: 'Steve Jobs'},
  {quote: 'Be yourself; everyone else is already taken.', 
    author: 'Oscar Wilde'},
  {quote: 'The way to get started is to quit talking and begin doing.', 
    author: 'Walt Disney'},
  {quote: 'Life is what happens to you while you\'re busy making other plans.', 
    author: 'John Lennon'},
  {quote: 'The future belongs to those who believe in the beauty of their dreams.',
    author: 'Eleanor Roosevelt'},
  {quote: 'It is during our darkest moments that we must focus to see the light.', 
    author: 'Aristotle'},
  {quote: 'Whoever is happy will make others happy too.', 
    author: 'Anne Frank'},
  {quote: 'You must be the change you wish to see in the world.', 
    author: 'Mahatma Gandhi'}
];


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
