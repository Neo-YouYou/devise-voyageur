// ===================================
// Currency Converter App - Main Logic
// ===================================

// Configuration
const CONFIG = {
    API_URL: 'https://api.exchangerate-api.com/v4/latest/',
    UPDATE_INTERVAL: 300000, // 5 minutes
    QUICK_AMOUNTS: [1, 5, 10, 20, 50]
};

// Flags mapping
const FLAGS = {
    'EUR': '🇪🇺', 'USD': '🇺🇸', 'GBP': '🇬🇧', 'JPY': '🇯🇵', 'CHF': '🇨🇭',
    'CAD': '🇨🇦', 'AUD': '🇦🇺', 'CNY': '🇨🇳', 'INR': '🇮🇳', 'BRL': '🇧🇷',
    'MXN': '🇲🇽', 'ZAR': '🇿🇦', 'SGD': '🇸🇬', 'HKD': '🇭🇰', 'NOK': '🇳🇴',
    'SEK': '🇸🇪', 'DKK': '🇩🇰', 'PLN': '🇵🇱', 'THB': '🇹🇭', 'MYR': '🇲🇾',
    'QAR': '🇶🇦'
};

// State Management
const state = {
    fromCurrency: 'EUR',
    toCurrency: 'USD',
    exchangeRate: null,
    lastUpdate: null,
    isLoading: false
};

// DOM Elements
const elements = {
    fromCurrency: document.getElementById('fromCurrency'),
    toCurrency: document.getElementById('toCurrency'),
    swapButton: document.getElementById('swapButton'),
    rateValue: document.getElementById('rateValue'),
    quickConversions: document.getElementById('quickConversions'),
    customAmount: document.getElementById('customAmount'),
    customResult: document.getElementById('customResult'),
    inputCurrency: document.getElementById('inputCurrency'),
    resultCurrency: document.getElementById('resultCurrency'),
    loadingOverlay: document.getElementById('loadingOverlay'),
    updateIndicator: document.getElementById('updateIndicator')
};

// ===================================
// API Functions
// ===================================

/**
 * Fetch exchange rates from API
 * @param {string} baseCurrency - Base currency code
 * @returns {Promise<Object>} Exchange rate data
 */
async function fetchExchangeRates(baseCurrency) {
    try {
        const response = await fetch(`${CONFIG.API_URL}${baseCurrency}`);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching exchange rates:', error);
        throw error;
    }
}

/**
 * Update exchange rate in state
 */
async function updateExchangeRate() {
    state.isLoading = true;
    showLoading();

    try {
        const data = await fetchExchangeRates(state.fromCurrency);

        if (data && data.rates && data.rates[state.toCurrency]) {
            state.exchangeRate = data.rates[state.toCurrency];
            state.lastUpdate = new Date(data.time_last_updated * 1000);

            updateUI();
            showUpdateIndicator();
        } else {
            throw new Error('Invalid exchange rate data');
        }
    } catch (error) {
        console.error('Failed to update exchange rate:', error);
        showError();
    } finally {
        state.isLoading = false;
        hideLoading();
    }
}

// ===================================
// UI Update Functions
// ===================================

/**
 * Update all UI elements with current exchange rate
 */
function updateUI() {
    updateRateDisplay();
    updateQuickConversions();
    updateCustomConversion();
    updateCurrencyLabels();
}

/**
 * Update the exchange rate display
 */
function updateRateDisplay() {
    if (state.exchangeRate) {
        const formattedRate = formatNumber(state.exchangeRate, 4);
        elements.rateValue.textContent = `1 ${state.fromCurrency} = ${formattedRate} ${state.toCurrency}`;

        // Add animation
        elements.rateValue.style.animation = 'none';
        setTimeout(() => {
            elements.rateValue.style.animation = 'fadeInUp 0.4s ease-out';
        }, 10);
    }
}

/**
 * Update quick conversion amounts
 */
function updateQuickConversions() {
    if (!state.exchangeRate) return;

    elements.quickConversions.innerHTML = '';

    CONFIG.QUICK_AMOUNTS.forEach((amount, index) => {
        const converted = amount * state.exchangeRate;
        const formattedConverted = formatCurrency(converted, state.toCurrency);

        const fromFlag = FLAGS[state.fromCurrency] || '';
        const toFlag = FLAGS[state.toCurrency] || '';

        const item = document.createElement('div');
        item.className = 'conversion-item';
        item.style.animationDelay = `${index * 0.05}s`;

        item.innerHTML = `
            <div class="conversion-amount">${fromFlag} ${formatCurrency(amount, state.fromCurrency)} ${state.fromCurrency}</div>
            <div class="conversion-result">${toFlag} ${formattedConverted} ${state.toCurrency}</div>
        `;

        elements.quickConversions.appendChild(item);
    });
}

/**
 * Update custom conversion result
 */
function updateCustomConversion() {
    const amount = parseFloat(elements.customAmount.value) || 0;
    const converted = amount * (state.exchangeRate || 0);

    const resultValue = elements.customResult.querySelector('.result-value');
    const formattedResult = formatNumber(converted, 2);

    resultValue.textContent = formattedResult;

    // Add animation
    resultValue.style.animation = 'none';
    setTimeout(() => {
        resultValue.style.animation = 'fadeInUp 0.3s ease-out';
    }, 10);
}

/**
 * Update currency labels
 */
function updateCurrencyLabels() {
    elements.inputCurrency.textContent = state.fromCurrency;
    elements.resultCurrency.textContent = state.toCurrency;
}

/**
 * Show update indicator animation
 */
function showUpdateIndicator() {
    const indicator = elements.updateIndicator;
    indicator.style.animation = 'none';
    setTimeout(() => {
        indicator.style.animation = 'fadeInUp 0.4s ease-out';
    }, 10);
}

/**
 * Show loading overlay
 */
function showLoading() {
    elements.loadingOverlay.classList.remove('hidden');
}

/**
 * Hide loading overlay
 */
function hideLoading() {
    setTimeout(() => {
        elements.loadingOverlay.classList.add('hidden');
    }, 500);
}

/**
 * Show error message
 */
function showError() {
    elements.rateValue.textContent = 'Erreur de chargement';
    elements.rateValue.style.color = 'var(--color-accent)';

    // Reset color after animation
    setTimeout(() => {
        elements.rateValue.style.color = '';
    }, 3000);
}

// ===================================
// LocalStorage Functions
// ===================================

/**
 * Save selected currencies to localStorage
 */
function saveCurrenciesToStorage() {
    try {
        localStorage.setItem('fromCurrency', state.fromCurrency);
        localStorage.setItem('toCurrency', state.toCurrency);
        console.log('💾 Devises sauvegardées:', state.fromCurrency, '→', state.toCurrency);
    } catch (error) {
        console.error('Erreur sauvegarde localStorage:', error);
    }
}

/**
 * Load saved currencies from localStorage
 */
function loadCurrenciesFromStorage() {
    try {
        const savedFromCurrency = localStorage.getItem('fromCurrency');
        const savedToCurrency = localStorage.getItem('toCurrency');

        if (savedFromCurrency) {
            state.fromCurrency = savedFromCurrency;
            elements.fromCurrency.value = savedFromCurrency;
        }

        if (savedToCurrency) {
            state.toCurrency = savedToCurrency;
            elements.toCurrency.value = savedToCurrency;
        }

        if (savedFromCurrency || savedToCurrency) {
            console.log('📂 Devises restaurées:', state.fromCurrency, '→', state.toCurrency);
        }
    } catch (error) {
        console.error('Erreur chargement localStorage:', error);
    }
}

// ===================================
// Utility Functions
// ===================================

/**
 * Format number with specified decimal places
 * @param {number} value - Number to format
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted number
 */
function formatNumber(value, decimals = 2) {
    return value.toLocaleString('fr-FR', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    });
}

/**
 * Format currency value
 * @param {number} value - Value to format
 * @param {string} currency - Currency code
 * @returns {string} Formatted currency
 */
function formatCurrency(value, currency) {
    // Special formatting for certain currencies
    const decimals = ['JPY', 'KRW'].includes(currency) ? 0 : 2;

    return value.toLocaleString('fr-FR', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    });
}

/**
 * Swap currencies
 */
function swapCurrencies() {
    // Swap values
    const temp = state.fromCurrency;
    state.fromCurrency = state.toCurrency;
    state.toCurrency = temp;

    // Update select elements
    elements.fromCurrency.value = state.fromCurrency;
    elements.toCurrency.value = state.toCurrency;

    // Save to localStorage
    saveCurrenciesToStorage();

    // Update exchange rate
    updateExchangeRate();
}

/**
 * Debounce function for input events
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===================================
// Event Handlers
// ===================================

/**
 * Handle currency change
 */
function handleCurrencyChange() {
    state.fromCurrency = elements.fromCurrency.value;
    state.toCurrency = elements.toCurrency.value;
    saveCurrenciesToStorage(); // Sauvegarder les devises
    updateExchangeRate();
}

/**
 * Handle custom amount input
 */
const handleCustomAmountInput = debounce(() => {
    updateCustomConversion();
}, 300);

/**
 * Handle swap button click
 */
function handleSwapClick() {
    swapCurrencies();
}

// ===================================
// Event Listeners
// ===================================

function initEventListeners() {
    // Currency selectors
    elements.fromCurrency.addEventListener('change', handleCurrencyChange);
    elements.toCurrency.addEventListener('change', handleCurrencyChange);

    // Swap button
    elements.swapButton.addEventListener('click', handleSwapClick);

    // Custom amount input
    elements.customAmount.addEventListener('input', handleCustomAmountInput);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + S to swap currencies
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            swapCurrencies();
        }
    });
}

// ===================================
// Initialization
// ===================================

/**
 * Initialize the application
 */
async function init() {
    console.log('🚀 Initializing Devise Voyageur...');

    // Load saved currencies from localStorage
    loadCurrenciesFromStorage();

    // Set initial state from select elements (may be overridden by localStorage)
    state.fromCurrency = elements.fromCurrency.value;
    state.toCurrency = elements.toCurrency.value;

    // Initialize event listeners
    initEventListeners();

    // Load initial exchange rates
    await updateExchangeRate();

    // Set up auto-update interval
    setInterval(() => {
        console.log('🔄 Auto-updating exchange rates...');
        updateExchangeRate();
    }, CONFIG.UPDATE_INTERVAL);

    console.log('✅ Devise Voyageur initialized successfully!');
}

// ===================================
// Start Application
// ===================================

// Wait for DOM to be fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ===================================
// Service Worker Registration (Optional)
// ===================================

// Uncomment to enable offline functionality
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered:', registration);
            })
            .catch(error => {
                console.log('SW registration failed:', error);
            });
    });
}
*/
