const quotes = [
  { text: "Stay hungry, stay foolish.", author: "Steve Jobs", category: "motivation" },
  { text: "The best way to predict the future is to create it.", author: "Peter Drucker", category: "success" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: "resilience" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt", category: "motivation" },
  { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair", category: "courage" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "work" },
  { text: "If you can dream it, you can do it.", author: "Walt Disney", category: "dreams" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela", category: "resilience" },
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi", category: "motivation" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", category: "confidence" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe", category: "motivation" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson", category: "productivity" },
  { text: "Quality is not an act, it is a habit.", author: "Aristotle", category: "discipline" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein", category: "opportunity" },
  { text: "Action is the foundational key to all success.", author: "Pablo Picasso", category: "success" },
  { text: "What we think, we become.", author: "Buddha", category: "mindset" },
  { text: "The journey of a thousand miles begins with one step.", author: "Lao Tzu", category: "motivation" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky", category: "courage" },
  { text: "Either you run the day, or the day runs you.", author: "Jim Rohn", category: "leadership" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan", category: "dreams" },
  { text: "Well done is better than well said.", author: "Benjamin Franklin", category: "discipline" },
  { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau", category: "success" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain", category: "productivity" },
  { text: "Do one thing every day that scares you.", author: "Eleanor Roosevelt", category: "courage" },
  { text: "Happiness depends upon ourselves.", author: "Aristotle", category: "mindset" },
  { text: "Opportunities don't happen. You create them.", author: "Chris Grosser", category: "opportunity" },
  { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey", category: "resilience" },
  { text: "If opportunity doesn't knock, build a door.", author: "Milton Berle", category: "opportunity" },
  { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs", category: "leadership" },
  { text: "Small deeds done are better than great deeds planned.", author: "Peter Marshall", category: "discipline" },
  { text: "Perseverance is not a long race; it is many short races one after another.", author: "Walter Elliot", category: "resilience" },
  { text: "When you have a dream, you've got to grab it and never let go.", author: "Carol Burnett", category: "dreams" },
  { text: "If you want to lift yourself up, lift up someone else.", author: "Booker T. Washington", category: "leadership" },
  { text: "Limit your always and your nevers.", author: "Amy Poehler", category: "mindset" },
  { text: "The best preparation for tomorrow is doing your best today.", author: "H. Jackson Brown Jr.", category: "productivity" },
];

const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const quoteBoxEl = document.querySelector(".quote-box");
const categorySelect = document.getElementById("category-select");
const newQuoteBtn = document.getElementById("new-quote-btn");
const copyQuoteBtn = document.getElementById("copy-quote-btn");
const tweetQuoteBtn = document.getElementById("tweet-quote-btn");

let currentQuote = null;

function getFilteredQuotes() {
  const selectedCategory = categorySelect.value;
  if (selectedCategory === "all") {
    return quotes;
  }
  return quotes.filter((quote) => quote.category === selectedCategory);
}

function showRandomQuote() {
  const filteredQuotes = getFilteredQuotes();
  if (filteredQuotes.length === 0) {
    quoteEl.textContent = "No quotes found for this category.";
    authorEl.textContent = "";
    currentQuote = null;
    return;
  }

  let randomIndex = Math.floor(Math.random() * filteredQuotes.length);
  while (filteredQuotes.length > 1 && filteredQuotes[randomIndex] === currentQuote) {
    randomIndex = Math.floor(Math.random() * filteredQuotes.length);
  }

  currentQuote = filteredQuotes[randomIndex];
  quoteEl.textContent = `"${currentQuote.text}"`;
  authorEl.textContent = `- ${currentQuote.author}`;
  triggerQuoteAnimation();
}

function triggerQuoteAnimation() {
  quoteBoxEl.classList.remove("quote-animate");
  void quoteBoxEl.offsetWidth;
  quoteBoxEl.classList.add("quote-animate");
}

function getCurrentQuoteText() {
  if (!currentQuote) {
    return "";
  }
  return `"${currentQuote.text}" - ${currentQuote.author}`;
}

function setupCategoryOptions() {
  const categories = [...new Set(quotes.map((quote) => quote.category))].sort();
  for (const category of categories) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category[0].toUpperCase() + category.slice(1);
    categorySelect.appendChild(option);
  }
}

async function copyCurrentQuote() {
  const text = getCurrentQuoteText();
  if (!text) return;

  await navigator.clipboard.writeText(text);
  copyQuoteBtn.textContent = "Copied!";
  setTimeout(() => {
    copyQuoteBtn.textContent = "Copy Quote";
  }, 1200);
}

function tweetCurrentQuote() {
  const text = getCurrentQuoteText();
  if (!text) return;

  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
  window.open(tweetUrl, "_blank", "noopener,noreferrer");
}

newQuoteBtn.addEventListener("click", showRandomQuote);
copyQuoteBtn.addEventListener("click", copyCurrentQuote);
tweetQuoteBtn.addEventListener("click", tweetCurrentQuote);
categorySelect.addEventListener("change", showRandomQuote);

setupCategoryOptions();
showRandomQuote();
