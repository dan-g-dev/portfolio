const quoteText = document.querySelector("#quote-text");
const quoteAuthor = document.querySelector("#quote-author");
const quoteButton = document.querySelector("#new-quote");

async function getQuote() {
  quoteText.textContent = "Loading...";
  quoteAuthor.textContent = "";

  try {
    const response = await fetch("https://dummyjson.com/quotes/random");

    if (!response.ok) {
      throw new Error("Failed to fetch quote.");
    }

    const quote = await response.json();

    quoteText.textContent = `"${quote.quote}"`;
    quoteAuthor.textContent = `— ${quote.author}`;
  } catch (error) {
    quoteText.textContent = "Unable to load a quote. Please try again.";
    quoteAuthor.textContent = "";
  }
}

quoteButton.addEventListener("click", getQuote);

getQuote();