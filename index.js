const quoteEl = document.getElementById("quote"); // Renamed for clarity
const authorEl = document.getElementById("author"); // Renamed for clarity

const apiUrl = "https://dummyjson.com/quotes/random";

async function getQuotes(apiUrl) {
  try {
    const res = await fetch(apiUrl);
    if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

    const data = await res.json();

    // Improved: Use .textContent for security
    quoteEl.textContent = data.quote;
    authorEl.textContent = data.author;
  } catch (error) {
    // Improved: Log the actual error object for debugging
    console.error("Failed to load a resource:", error);
    // Set placeholder text in case of error
    quoteEl.textContent = "An error occurred while fetching the quote.";
    authorEl.textContent = "Error";
  }
}

getQuotes(apiUrl);

function tweet() {
  const quoteText = quoteEl.textContent;
  const authorText = authorEl.textContent;

  // CRUCIAL: Use encodeURIComponent to handle special characters (&, #, ?, etc.)
  const tweetText = encodeURIComponent(`"${quoteText}" — ${authorText}`);

  window.open(
    `https://twitter.com/intent/tweet?text=${tweetText}`,
    "Tweet Window",
    "width=600, height=300"
  );
}

// NOTE: You must attach the tweet function to your button in the HTML or via an event listener:
// document.getElementById('tweet-btn').addEventListener('click', tweet);
