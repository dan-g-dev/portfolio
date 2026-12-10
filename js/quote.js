import { fetchJson } from "./api.js";
const quoteText = document.querySelector("#quote-text");
const quoteAuthor = document.querySelector("#quote-author");
const quoteButton = document.querySelector("#new-quote");

async function getQuote() {
    quoteText.textContent = "Loading...";
    quoteAuthor.textContent = "";

    try {
        const quote = await fetchJson("https://dummyjson.com/quotes/random");

        quoteText.textContent = `"${quote.quote}"`;
        quoteAuthor.textContent = `— ${quote.author}`;
    } catch {
        quoteText.textContent = "Unable to load a quote. Please try again.";
        quoteAuthor.textContent = "";
    }
}

quoteButton.addEventListener("click", getQuote);

getQuote();
