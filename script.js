// script.js
const currencies = [
  { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸" },
  { code: "EUR", name: "Euro", symbol: "€", flag: "🇪🇺" },
  { code: "GBP", name: "British Pound", symbol: "£", flag: "🇬🇧" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", flag: "🇯🇵" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", flag: "🇦🇺" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$", flag: "🇨🇦" },
  { code: "CHF", name: "Swiss Franc", symbol: "Fr", flag: "🇨🇭" },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥", flag: "🇨🇳" },
  { code: "INR", name: "Indian Rupee", symbol: "₹", flag: "🇮🇳" },
  { code: "MXN", name: "Mexican Peso", symbol: "$", flag: "🇲🇽" },
  { code: "BRL", name: "Brazilian Real", symbol: "R$", flag: "🇧🇷" },
  { code: "KRW", name: "South Korean Won", symbol: "₩", flag: "🇰🇷" },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$", flag: "🇸🇬" },
  { code: "HKD", name: "Hong Kong Dollar", symbol: "HK$", flag: "🇭🇰" },
  { code: "NOK", name: "Norwegian Krone", symbol: "kr", flag: "🇳🇴" },
  { code: "SEK", name: "Swedish Krona", symbol: "kr", flag: "🇸🇪" },
  { code: "DKK", name: "Danish Krone", symbol: "kr", flag: "🇩🇰" },
  { code: "NZD", name: "New Zealand Dollar", symbol: "NZ$", flag: "🇳🇿" },
  { code: "ZAR", name: "South African Rand", symbol: "R", flag: "🇿🇦" },
  { code: "RUB", name: "Russian Ruble", symbol: "₽", flag: "🇷🇺" },
  { code: "TRY", name: "Turkish Lira", symbol: "₺", flag: "🇹🇷" },
  { code: "PLN", name: "Polish Zloty", symbol: "zł", flag: "🇵🇱" },
  { code: "THB", name: "Thai Baht", symbol: "฿", flag: "🇹🇭" },
  { code: "IDR", name: "Indonesian Rupiah", symbol: "Rp", flag: "🇮🇩" },
  { code: "MYR", name: "Malaysian Ringgit", symbol: "RM", flag: "🇲🇾" },
  { code: "PHP", name: "Philippine Peso", symbol: "₱", flag: "🇵🇭" },
  { code: "CZK", name: "Czech Koruna", symbol: "Kč", flag: "🇨🇿" },
  { code: "ILS", name: "Israeli Shekel", symbol: "₪", flag: "🇮🇱" },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ", flag: "🇦🇪" },
  { code: "SAR", name: "Saudi Riyal", symbol: "﷼", flag: "🇸🇦" }
];

const fromSelect = document.getElementById("fromCurrency");
const toSelect = document.getElementById("toCurrency");
const amountInput = document.getElementById("amount");
const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");
const resultDiv = document.getElementById("result");

// Populate currency dropdowns
function populateSelects() {
  currencies.forEach(currency => {
    const option1 = new Option(`${currency.flag} ${currency.code} - ${currency.name}`, currency.code);
    const option2 = new Option(`${currency.flag} ${currency.code} - ${currency.name}`, currency.code);
    fromSelect.add(option1);
    toSelect.add(option2);
  });
  fromSelect.value = "USD";
  toSelect.value = "EUR";
}

// Get currency data by code
function getCurrency(code) {
  return currencies.find(c => c.code === code);
}

// Swap currencies
swapBtn.addEventListener("click", () => {
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
  resultDiv.classList.add("hidden");
});

// Convert currency
convertBtn.addEventListener("click", async () => {
  const amount = parseFloat(amountInput.value);
  const from = fromSelect.value;
  const to = toSelect.value;

  if (isNaN(amount) || amount <= 0) {
    alert("Please enter a valid amount greater than 0");
    return;
  }

  convertBtn.disabled = true;
  convertBtn.textContent = "Converting...";

  try {
    const response = await fetch(
      `https://v6.exchangerate-api.com/v6/814385ebe55498d47ded4e4f/latest/${from}`
    );
    const data = await response.json();

    if (data.result === "success") {
      const rate = data.conversion_rates[to];
      if (rate) {
        const result = amount * rate;
        const toCurrency = getCurrency(to);
        
        resultDiv.innerHTML = `
          <p class="result-small">${amount.toLocaleString()} ${from} =</p>
          <p class="result-large">${toCurrency.symbol}${result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          <p class="result-small">${toCurrency.name}</p>
          <p class="result-rate">1 ${from} = ${rate.toFixed(6)} ${to}</p>
        `;
        resultDiv.classList.remove("hidden");
      } else {
        alert("Currency not available");
      }
    } else {
      throw new Error("API Error");
    }
  } catch (error) {
    alert("Failed to fetch exchange rates. Please try again.");
  } finally {
    convertBtn.disabled = false;
    convertBtn.textContent = "Get Exchange Rate";
  }
});

// Initialize
populateSelects();
resultDiv.classList.add("hidden");