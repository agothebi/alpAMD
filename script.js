// --- ⚠️ EDIT THESE VALUES ---
const YOUR_API_KEY = "d415jqpr01qo6qdf1ke0d415jqpr01qo6qdf1keg";
const friendSoldPrice = 221.83; // The price per share your friend sold at
const numShares = 36.05;           // How many shares they sold

// --- No need to edit below this line ---

// This function runs when the page loads
window.addEventListener('load', () => {
    getAmdPrice();
});

async function getAmdPrice() {
    // This is the "endpoint" or URL we are getting data from
    const apiUrl = `https://finnhub.io/api/v1/quote?symbol=AMD&token=${YOUR_API_KEY}`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // 'c' is what Finnhub calls the 'current price'
        const currentPrice = data.c; 

        // 1. Calculate the value of the shares now
        const currentValue = currentPrice * numShares;

        // 2. Calculate the value your friend got
        const soldValue = friendSoldPrice * numShares;

        // 3. Calculate the difference (the "loss")
        const loss = currentValue - soldValue;

        // Find the HTML elements by their ID
        const lossElement = document.getElementById('loss-amount');
        const priceElement = document.getElementById('current-price');

        // Update the text on the page
        // toFixed(2) makes it look like money (e.g., 123.45)
        lossElement.textContent = '$' + loss.toFixed(2);
        priceElement.textContent = `(Current AMD Price: $${currentPrice.toFixed(2)})`;

    } catch (error) {
        console.error("Error fetching stock data:", error);
        document.getElementById('loss-amount').textContent = "Error";
    }
}