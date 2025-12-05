const currencyFlags = {
    USD: 'us', 
    EUR: 'eu', 
    GBP: 'gb', 
    INR: 'in', 
    JPY: 'jp',
    AUD: 'au', 
    CAD: 'ca', 
    CHF: 'ch', 
    CNY: 'cn', 
    AED: 'ae'
};

const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const fromFlag = document.getElementById('fromFlag');
const toFlag = document.getElementById('toFlag');
const amount = document.getElementById('amount');
const convertedAmount = document.getElementById('convertedAmount');
const convertBtn = document.getElementById('convertBtn');
const swapBtn = document.getElementById('swapBtn');
const result = document.getElementById('result');
const exchangeRate = document.getElementById('exchangeRate');

function updateFlag(selectElement, flagElement) {
    const currency = selectElement.value;
    const countryCode = currencyFlags[currency];
    flagElement.src = `https://flagcdn.com/w80/${countryCode}.png`;
}

async function convertCurrency() {
    const from = fromCurrency.value;
    const to = toCurrency.value;
    const amt = parseFloat(amount.value);

    if (!amt || amt <= 0) {
        alert('Please enter a valid amount');
        return;
    }

    try {
        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const data = await response.json();
        const rate = data.rates[to];
        const converted = (amt * rate).toFixed(2);

        convertedAmount.value = converted;
        result.textContent = `${amt} ${from} = ${converted} ${to}`;
        result.classList.add('show');
        exchangeRate.textContent = `1 ${from} = ${rate.toFixed(4)} ${to}`;
    } catch (error) {
        alert('Error fetching exchange rates. Please try again.');
        console.error(error);
    }
}

function swapCurrencies() {
    const tempCurrency = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = tempCurrency;

    updateFlag(fromCurrency, fromFlag);
    updateFlag(toCurrency, toFlag);

    if (convertedAmount.value) {
        amount.value = convertedAmount.value;
        convertCurrency();
    }
}

fromCurrency.addEventListener('change', () => updateFlag(fromCurrency, fromFlag));
toCurrency.addEventListener('change', () => updateFlag(toCurrency, toFlag));
convertBtn.addEventListener('click', convertCurrency);
swapBtn.addEventListener('click', swapCurrencies);
amount.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') convertCurrency();
});

// Initial conversion
convertCurrency();