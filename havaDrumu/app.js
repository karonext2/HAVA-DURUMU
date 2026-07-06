// DOM Elements
const searchForm = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const loader = document.getElementById('loader');
const errorCard = document.getElementById('error-card');
const errorMessage = document.getElementById('error-message');
const weatherCard = document.getElementById('weather-card');
const modeBanner = document.getElementById('mode-banner');

// Weather Details DOM
const cityNameEl = document.getElementById('city-name');
const currentDateEl = document.getElementById('current-date');
const temperatureEl = document.getElementById('temperature');
const weatherDescEl = document.getElementById('weather-description');
const iconWrapper = document.getElementById('weather-icon-wrapper');
const feelsLikeEl = document.getElementById('feels-like');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('wind-speed');
const pressureEl = document.getElementById('pressure');

// Settings DOM
const settingsToggle = document.getElementById('settings-toggle');
const settingsPanel = document.getElementById('settings-panel');
const apiKeyInput = document.getElementById('api-key-input');
const saveApiKeyBtn = document.getElementById('save-api-key');
const clearApiKeyBtn = document.getElementById('clear-api-key');
const closeSettingsBtn = document.getElementById('close-settings');
const apiStatusMsg = document.getElementById('api-status-msg');

// Application State
let apiKey = localStorage.getItem('openweathermap_api_key') || '';

// Initialize Lucide Icons
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    
    // Load Saved API key into input
    if (apiKey) {
        apiKeyInput.value = apiKey;
        updateModeBanner(true);
    } else {
        updateModeBanner(false);
    }
    
    // Initial fetch for a default city
    fetchWeatherData('İstanbul');
});

// Settings Event Listeners
settingsToggle.addEventListener('click', () => {
    settingsPanel.classList.toggle('hidden');
});

closeSettingsBtn.addEventListener('click', () => {
    settingsPanel.classList.add('hidden');
});

saveApiKeyBtn.addEventListener('click', () => {
    const key = apiKeyInput.value.trim();
    if (key) {
        localStorage.setItem('openweathermap_api_key', key);
        apiKey = key;
        showSettingsStatus('API anahtarı başarıyla kaydedildi!', 'success');
        updateModeBanner(true);
        setTimeout(() => settingsPanel.classList.add('hidden'), 1000);
        // Refresh with currently viewed city or default
        const currentCity = cityNameEl.textContent.split(',')[0] || 'İstanbul';
        fetchWeatherData(currentCity);
    } else {
        showSettingsStatus('Lütfen geçerli bir anahtar girin.', 'error');
    }
});

clearApiKeyBtn.addEventListener('click', () => {
    localStorage.removeItem('openweathermap_api_key');
    apiKey = '';
    apiKeyInput.value = '';
    showSettingsStatus('API anahtarı temizlendi. Tanıtım moduna dönüldü.', 'info');
    updateModeBanner(false);
    // Refresh weather card in mock mode
    const currentCity = cityNameEl.textContent.split(',')[0] || 'İstanbul';
    fetchWeatherData(currentCity);
});

function showSettingsStatus(msg, type) {
    apiStatusMsg.textContent = msg;
    apiStatusMsg.className = `status-message ${type}`;
    if (type === 'success') apiStatusMsg.style.color = '#51cf66';
    if (type === 'error') apiStatusMsg.style.color = '#ff8787';
    if (type === 'info') apiStatusMsg.style.color = '#e9ecef';
    setTimeout(() => {
        apiStatusMsg.textContent = '';
    }, 3000);
}

function updateModeBanner(isLive) {
    if (isLive) {
        modeBanner.style.background = 'rgba(76, 201, 240, 0.1)';
        modeBanner.style.borderColor = 'rgba(76, 201, 240, 0.2)';
        modeBanner.innerHTML = `
            <i data-lucide="zap" class="banner-icon" style="color: #4cc9f0;"></i>
            <span>Gerçek zamanlı mod aktif. Veriler OpenWeatherMap API üzerinden çekilmektedir.</span>
        `;
    } else {
        modeBanner.style.background = 'rgba(255, 255, 255, 0.06)';
        modeBanner.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        modeBanner.innerHTML = `
            <i data-lucide="info" class="banner-icon"></i>
            <span>Tanıtım modunda çalışıyor. Gerçek zamanlı hava durumu için sağ üstteki ayarlar simgesinden API anahtarı ekleyebilirsiniz.</span>
        `;
    }
    lucide.createIcons();
}

// Search Submission
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (city) {
        fetchWeatherData(city);
    }
});

// Normalize Text for Turkish Characters and Case Insensitivity
const normalizeText = (text) => {
    return text
        .replace(/İ/g, 'i')
        .replace(/I/g, 'ı')
        .toLowerCase()
        .replace(/ı/g, 'i')
        .replace(/ğ/g, 'g')
        .replace(/ü/g, 'u')
        .replace(/ş/g, 's')
        .replace(/ö/g, 'o')
        .replace(/ç/g, 'c')
        .trim();
};

// Mock Data Store
const mockWeatherData = {
    "istanbul": { name: "İstanbul", country: "TR", temp: 24, feels: 25, humidity: 62, wind: 12, pressure: 1013, condition: "clear-day", desc: "Açık ve Güneşli" },
    "ankara": { name: "Ankara", country: "TR", temp: 20, feels: 19, humidity: 45, wind: 15, pressure: 1016, condition: "cloudy", desc: "Parçalı Bulutlu" },
    "izmir": { name: "İzmir", country: "TR", temp: 29, feels: 31, humidity: 55, wind: 18, pressure: 1011, condition: "clear-day", desc: "Sıcak ve Net" },
    "londra": { name: "Londra", country: "GB", temp: 15, feels: 14, humidity: 82, wind: 24, pressure: 1008, condition: "rainy", desc: "Hafif Yağmurlu" },
    "london": { name: "Londra", country: "GB", temp: 15, feels: 14, humidity: 82, wind: 24, pressure: 1008, condition: "rainy", desc: "Hafif Yağmurlu" },
    "new york": { name: "New York", country: "US", temp: 2, feels: -3, humidity: 75, wind: 28, pressure: 1005, condition: "snowy", desc: "Yoğun Kar Yağışlı" },
    "tokyo": { name: "Tokyo", country: "JP", temp: 18, feels: 18, humidity: 70, wind: 8, pressure: 1015, condition: "cloudy", desc: "Çok Bulutlu" },
    "paris": { name: "Paris", country: "FR", temp: 17, feels: 16, humidity: 65, wind: 14, pressure: 1012, condition: "cloudy", desc: "Bulutlu" },
    "berlin": { name: "Berlin", country: "DE", temp: 14, feels: 13, humidity: 78, wind: 19, pressure: 1010, condition: "rainy", desc: "Çiseleyen Yağmur" },
    "moskova": { name: "Moskova", country: "RU", temp: -5, feels: -10, humidity: 88, wind: 22, pressure: 1002, condition: "snowy", desc: "Dondurucu Kar Yağışlı" },
    "moscow": { name: "Moskova", country: "RU", temp: -5, feels: -10, humidity: 88, wind: 22, pressure: 1002, condition: "snowy", desc: "Dondurucu Kar Yağışlı" },
    "sydney": { name: "Sidney", country: "AU", temp: 22, feels: 22, humidity: 58, wind: 10, pressure: 1018, condition: "clear-day", desc: "Açık ve Ferah" },
    "sidney": { name: "Sidney", country: "AU", temp: 22, feels: 22, humidity: 58, wind: 10, pressure: 1018, condition: "clear-day", desc: "Açık ve Ferah" },
    "kahire": { name: "Kahire", country: "EG", temp: 35, feels: 38, humidity: 30, wind: 16, pressure: 1008, condition: "clear-day", desc: "Sıcak ve Kurak" },
    "cairo": { name: "Kahire", country: "EG", temp: 35, feels: 38, humidity: 30, wind: 16, pressure: 1008, condition: "clear-day", desc: "Sıcak ve Kurak" }
};

// Main Data Fetch Coordinator
function fetchWeatherData(city) {
    // Show spinner loading, hide content cards
    loader.classList.remove('hidden');
    weatherCard.classList.add('hidden');
    errorCard.classList.add('hidden');
    
    if (apiKey) {
        // Live Fetch Mode
        const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=tr`;
        
        fetch(apiURL)
            .then(response => {
                if (!response.ok) {
                    if (response.status === 401) {
                        throw new Error("Geçersiz API Anahtarı! Ayarlar menüsünden düzeltiniz.");
                    }
                    throw new Error("Şehir bulunamadı. Lütfen adı kontrol edin.");
                }
                return response.json();
            })
            .then(data => {
                const mappedData = parseOpenWeatherData(data);
                updateUI(mappedData);
            })
            .catch(err => {
                showError(err.message);
            });
    } else {
        // Demo / Mock Data Fallback Mode
        const normalized = normalizeText(city);
        setTimeout(() => {
            if (mockWeatherData[normalized]) {
                updateUI(mockWeatherData[normalized]);
            } else {
                showError(`"${city}" tanıtım modunda bulunamadı. Lütfen 'İstanbul', 'Londra', 'New York', 'Tokyo', 'Kahire' gibi popüler şehirleri arayın ya da kendi API anahtarınızı tanımlayın.`);
            }
        }, 600); // Simulate API latency
    }
}

// Convert OpenWeather response into our uniform weather format
function parseOpenWeatherData(data) {
    const rawCondition = data.weather[0].main.toLowerCase();
    const iconCode = data.weather[0].icon;
    let condition = "clear-day";
    
    if (rawCondition.includes('clear')) {
        condition = iconCode.includes('n') ? 'clear-night' : 'clear-day';
    } else if (rawCondition.includes('cloud')) {
        condition = 'cloudy';
    } else if (rawCondition.includes('rain') || rawCondition.includes('drizzle')) {
        condition = 'rainy';
    } else if (rawCondition.includes('snow')) {
        condition = 'snowy';
    } else if (rawCondition.includes('thunderstorm')) {
        condition = 'thunderstorm';
    } else {
        condition = 'cloudy'; // Fallback for mist/haze/fog
    }

    return {
        name: data.name,
        country: data.sys.country,
        temp: Math.round(data.main.temp),
        feels: Math.round(data.main.feels_like),
        humidity: data.main.humidity,
        wind: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
        pressure: data.main.pressure,
        condition: condition,
        desc: data.weather[0].description
    };
}

// Update the Graphical User Interface
function updateUI(weather) {
    loader.classList.add('hidden');
    
    // Set text contents
    cityNameEl.textContent = `${weather.name}, ${weather.country}`;
    currentDateEl.textContent = getFormattedDate();
    temperatureEl.textContent = weather.temp;
    weatherDescEl.textContent = weather.desc;
    
    feelsLikeEl.textContent = `${weather.feels}°C`;
    humidityEl.textContent = `${weather.humidity}%`;
    windSpeedEl.textContent = `${weather.wind} km/s`;
    pressureEl.textContent = `${weather.pressure} hPa`;
    
    // Manage Dynamic Icon & Body Theme
    updateTheme(weather.condition);
    
    // Show Main Card
    weatherCard.classList.remove('hidden');
}

// Manage backgrounds and weather icon markup based on weather conditions
function updateTheme(condition) {
    // 1. Set Body Class for background gradient transitions
    document.body.className = `weather-${condition}`;
    
    // 2. Map condition to Lucide Icon
    let iconName = 'sun';
    if (condition === 'clear-night') iconName = 'moon';
    else if (condition === 'cloudy') iconName = 'cloud';
    else if (condition === 'rainy') iconName = 'cloud-rain';
    else if (condition === 'snowy') iconName = 'snowflake';
    else if (condition === 'thunderstorm') iconName = 'cloud-lightning';
    
    // Insert the icon tag
    iconWrapper.innerHTML = `<i data-lucide="${iconName}" class="weather-icon animate-float"></i>`;
    
    // Reinitialize icons with Lucide library
    lucide.createIcons();
}

// Show Error Panel
function showError(message) {
    loader.classList.add('hidden');
    weatherCard.classList.add('hidden');
    errorMessage.textContent = message;
    errorCard.classList.remove('hidden');
}

// Generate formatted Date in Turkish
function getFormattedDate() {
    const options = { weekday: 'long', day: 'numeric', month: 'long' };
    const today = new Date();
    return today.toLocaleDateString('tr-TR', options);
}
