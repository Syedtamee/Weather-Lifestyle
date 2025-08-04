
        const openWeatherApiKey = "bf91d68dcdb8b9f87a74ea5f3b159d38";
        const openCageKey = "5aabe0213e074b61b57d2b2af73e58ca";
        const timeZoneDbKey = "Z4YU0VQXIP6O";
        const newsApiKey = "3a9030c23dd34435bdfb53f56f809bd6";

        const cities = [
            "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Pune", "Ahmedabad", "Jaipur", "Surat",
            "Lucknow", "Kanpur", "Nagpur", "Visakhapatnam", "Indore", "Thane", "Bhopal", "Patna", "Vadodara", "Ghaziabad",
            "Agra", "Ajmer", "Aligarh", "Allahabad", "Amritsar", "Aurangabad", "Bareilly", "Belgaum", "Bhavnagar", "Bhilai",
            "Bhiwandi", "Bikaner", "Bokaro Steel City", "Chandigarh", "Coimbatore", "Cuttack", "Dehradun", "Dhanbad", "Durgapur", "Erode",
            "Gurgaon", "Noida", "Faridabad", "Ghaziabad", "Meerut", "Asansol", "Bhubaneswar", "Bokaro Steel City", "Gwalior", "Jabalpur",
            "Jamshedpur", "Jodhpur", "Kakinada", "Kochi", "Kolhapur", "Kollam", "Kota", "Kozhikode", "Ludhiana", "Madurai",
            "Malappuram", "Mathura", "Mangalore", "Meerut", "Moradabad", "Mysore", "Nanded", "Nashik", "Nellore", "Patiala",
            "Pondicherry", "Purulia", "Raipur", "Rajkot", "Ranchi", "Rourkela", "Salem", "Sangli", "Shimla", "Siliguri",
            "Solapur", "Srinagar", "Thiruvananthapuram", "Tiruchirappalli", "Tirunelveli", "Tiruppur", "Udaipur", "Ujjain", "Varanasi", "Vijayawada",
            "London", "New York", "Tokyo", "Paris", "Dubai", "Singapore", "Sydney", "Toronto", "Berlin", "Rome",
            "Beijing", "Moscow", "Seoul", "Bangkok", "Istanbul", "Cairo", "Rio de Janeiro", "Mexico City", "Johannesburg", "Buenos Aires",
            "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego", "Dallas", "San Jose", "Austin",
            "Jacksonville", "Fort Worth", "Columbus", "Charlotte", "San Francisco", "Indianapolis", "Seattle", "Denver", "Washington", "Boston",
            "Madrid", "Barcelona", "Munich", "Hamburg", "Amsterdam", "Brussels", "Vienna", "Prague", "Budapest", "Warsaw",
            "Athens", "Lisbon", "Stockholm", "Oslo", "Copenhagen", "Helsinki", "Dublin", "Zurich", "Geneva", "Luxembourg",
            "Shanghai", "Hong Kong", "Taipei", "Manila", "Kuala Lumpur", "Jakarta", "Hanoi", "Ho Chi Minh City", "Phnom Penh", "Vientiane",
            "Yangon", "Dhaka", "Kathmandu", "Colombo", "Islamabad", "Karachi", "Lahore", "Tashkent", "Astana", "Bishkek",
            "Riyadh", "Jeddah", "Mecca", "Medina", "Doha", "Manama", "Kuwait City", "Muscat", "Sana'a", "Baghdad",
            "Tehran", "Damascus", "Beirut", "Amman", "Jerusalem", "Tel Aviv", "Ramallah", "Gaza", "Nicosia", "Abu Dhabi",
            "Nairobi", "Addis Ababa", "Dar es Salaam", "Kampala", "Kigali", "Bujumbura", "Mogadishu", "Djibouti", "Lagos", "Abuja",
            "Accra", "Dakar", "Bamako", "Ouagadougou", "Niamey", "Conakry", "Monrovia", "Freetown", "Banjul", "Cape Town",
            "Lima", "Bogotá", "Santiago", "Caracas", "Quito", "La Paz", "Asunción", "Montevideo", "Georgetown", "Paramaribo",
            "Cayenne", "Brasília", "São Paulo", "Salvador", "Fortaleza", "Recife", "Porto Alegre", "Curitiba", "Belém", "Manaus"
        ];

        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 20;

            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');

                const size = Math.random() * 4 + 2;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;

                particle.style.left = `${Math.random() * 100}%`;
                particle.style.top = `${Math.random() * 100}%`;

                const duration = Math.random() * 10 + 10;
                particle.style.animationDuration = `${duration}s`;

                particle.style.animationDelay = `${Math.random() * 10}s`;

                particlesContainer.appendChild(particle);
            }
        }

        document.getElementById("cityInput").addEventListener("input", function () {
            const input = this.value.toLowerCase();
            const autocompleteList = document.getElementById("autocomplete-list");
            autocompleteList.innerHTML = "";

            if (input.length === 0) {
                autocompleteList.style.display = "none";
                return;
            }

            const matches = cities.filter(city =>
                city.toLowerCase().startsWith(input)
            ).slice(0, 10);

            if (matches.length > 0) {
                matches.forEach(city => {
                    const div = document.createElement("div");
                    div.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${city}`;
                    div.addEventListener("click", function () {
                        document.getElementById("cityInput").value = city;
                        autocompleteList.style.display = "none";
                    });
                    autocompleteList.appendChild(div);
                });
                autocompleteList.style.display = "block";
            } else {
                autocompleteList.style.display = "none";
            }
        });

        document.addEventListener("click", function (e) {
            if (e.target.id !== "cityInput") {
                document.getElementById("autocomplete-list").style.display = "none";
            }
        });

        async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    if (!city) {
        alert("Please enter a city name.");
        return;
    }

    // Clear any existing interval
    if (window.cityTimeInterval) {
        clearInterval(window.cityTimeInterval);
    }

    // Show loading state
    document.getElementById("weatherResult").innerHTML = `
        <div class="weather-card" style="grid-column: 1/-1">
            <div class="loading"></div>
            <p>Loading weather data for ${city}...</p>
        </div>
    `;

    try {
        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${openWeatherApiKey}&units=metric`;
        const weatherRes = await fetch(weatherUrl);
        
        if (!weatherRes.ok) {
            throw new Error(`API request failed with status ${weatherRes.status}`);
        }

        const weatherData = await weatherRes.json();
        
        if (weatherData.cod !== 200) {
            throw new Error(weatherData.message || "City not found");
        }

        // Get timezone offset (in seconds)
        const timezoneOffset = weatherData.timezone;
        
        // Function to update time display
        const updateTimeDisplay = () => {
            const now = new Date();
            const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
            const localTime = new Date(utcTime + (timezoneOffset * 1000));
            
            // Format time in 12-hour AM/PM format
            const timeString = localTime.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
            });
            
            // Format date in a readable format
            const dateString = localTime.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            document.getElementById("dateTimeDisplay").innerHTML = `
                <div class="weather-card">
                    <i class="fas fa-clock" style="font-size: 2rem; color: var(--primary)"></i>
                    <div class="weather-value">${timeString}</div>
                    <div class="weather-label">${dateString}</div>
                    <div class="weather-label">${city} Local Time</div>
                </div>
            `;
        };
        
        // Initial update
        updateTimeDisplay();
        
        // Set up interval for continuous updates
        window.cityTimeInterval = setInterval(updateTimeDisplay, 1000);
        
        // Process weather data
        const { temp, humidity, pressure, feels_like } = weatherData.main;
        const rain = weatherData.rain ? weatherData.rain["1h"] || 0 : 0;
        const windSpeed = weatherData.wind ? weatherData.wind.speed : 0;
        const { lon, lat } = weatherData.coord;
        const icon = weatherData.weather[0].icon;
        const description = weatherData.weather[0].description;
        
        // Get air quality data
        let aqiValue = 1;
        let aqiText = "Good";
        try {
            const airQualityUrl = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${openWeatherApiKey}`;
            const aqiRes = await fetch(airQualityUrl);
            if (aqiRes.ok) {
                const aqiData = await aqiRes.json();
                aqiValue = aqiData.list[0].main.aqi;
                aqiText = ["Good", "Fair", "Moderate", "Poor", "Very Poor"][aqiValue - 1];
            }
        } catch (aqiError) {
            console.error("Failed to fetch air quality data:", aqiError);
        }

        // Update weather display
        document.getElementById("weatherResult").innerHTML = `
            <div class="weather-card">
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather icon" class="weather-icon">
                <div class="weather-value">${Math.round(temp)}°C</div>
                <div class="weather-label">${description}</div>
            </div>
            <div class="weather-card">
                <i class="fas fa-tint" style="font-size: 2rem; color: var(--primary)"></i>
                <div class="weather-value">${humidity}%</div>
                <div class="weather-label">Humidity</div>
            </div>
            <div class="weather-card">
                <i class="fas fa-wind" style="font-size: 2rem; color: var(--primary)"></i>
                <div class="weather-value">${windSpeed.toFixed(1)} m/s</div>
                <div class="weather-label">Wind Speed</div>
            </div>
            <div class="weather-card">
                <i class="fas fa-smog" style="font-size: 2rem; color: var(--primary)"></i>
                <div class="weather-value ${aqiValue > 3 ? 'severity-high' : aqiValue > 2 ? 'severity-medium' : 'severity-low'}">${aqiValue}</div>
                <div class="weather-label">AQI (${aqiText})</div>
            </div>
            <div class="weather-card">
                <i class="fas fa-cloud-rain" style="font-size: 2rem; color: var(--primary)"></i>
                <div class="weather-value">${rain}%</div>
                <div class="weather-label">Rain Chance</div>
            </div>
            <div class="weather-card">
                <i class="fas fa-temperature-low" style="font-size: 2rem; color: var(--primary)"></i>
                <div class="weather-value">${Math.round(feels_like)}°C</div>
                <div class="weather-label">Feels Like</div>
            </div>
        `;
        
        let precautions = [];
        if (temp > 35) precautions.push("Stay hydrated and avoid peak sun hours (10am-4pm). Use sunscreen with SPF 30+.");
        if (temp < 5) precautions.push("Wear layered warm clothing and protect extremities. Watch for signs of frostbite.");
        if (humidity > 80) precautions.push("Watch for signs of mold and use dehumidifiers if possible. Avoid strenuous outdoor activities.");
        if (rain > 30) precautions.push("Carry rain gear and be cautious of slippery surfaces. Allow extra travel time.");
        if (aqiValue >= 4) precautions.push("Minimize outdoor activities; sensitive groups should stay indoors. Consider wearing a mask.");
        if (windSpeed > 10) precautions.push("Secure outdoor objects and be cautious of flying debris. Watch for falling branches.");
        
        const defaultTips = [
            "Check weather forecasts regularly for updates on changing conditions.",
            "Maintain an emergency kit with essentials like water, food, and medications.",
            "Ensure proper ventilation in indoor spaces to maintain air quality."
        ];
        
        while (precautions.length < 3) {
            const tip = defaultTips.shift();
            if (tip) precautions.push(tip);
        }
        
        document.getElementById("precautionAdvice").innerHTML = `
            <h2><i class="fas fa-shield-alt"></i> Weather Precautions</h2>
            <ul class="precaution-list">
                ${precautions.map(p => `<li>${p}</li>`).join("")}
            </ul>
        `;
        
        updateAlerts(weatherData, aqiValue);
        
    } catch (error) {
        console.error("Weather fetch error:", error);
        document.getElementById("weatherResult").innerHTML = `
            <div class="weather-card" style="grid-column: 1/-1">
                <i class="fas fa-exclamation-triangle" style="color: var(--danger); font-size: 2rem"></i>
                <p>${error.message || "Failed to fetch weather data. Please try again."}</p>
            </div>
        `;
    }
}

        function updateAlerts(weatherData, aqiValue) {
            const alertList = document.getElementById("alertList");
            const alerts = [];

            if (weatherData.main.temp > 35) {
                alerts.push({
                    icon: "fa-sun",
                    title: "Heatwave Alert",
                    desc: "High temperatures expected. Stay hydrated and avoid direct sun exposure.",
                    severity: "medium"
                });
            } else if (weatherData.main.temp < 5) {
                alerts.push({
                    icon: "fa-snowflake",
                    title: "Cold Weather Alert",
                    desc: "Low temperatures expected. Dress warmly and protect exposed skin.",
                    severity: "medium"
                });
            }

            if (weatherData.rain && weatherData.rain["1h"] > 10) {
                alerts.push({
                    icon: "fa-umbrella",
                    title: "Heavy Rain Alert",
                    desc: `Significant rainfall (${weatherData.rain["1h"]}mm) expected. Be cautious of flooding.`,
                    severity: "high"
                });
            }

            if (weatherData.wind && weatherData.wind.speed > 10) {
                alerts.push({
                    icon: "fa-wind",
                    title: "High Wind Alert",
                    desc: `Strong winds (${weatherData.wind.speed}m/s) expected. Secure loose objects.`,
                    severity: "medium"
                });
            }

            if (aqiValue >= 4) {
                alerts.push({
                    icon: "fa-smog",
                    title: "Poor Air Quality",
                    desc: "Air quality is unhealthy. Limit outdoor activities.",
                    severity: "high"
                });
            }

            if (alerts.length === 0) {
                alerts.push(
                    {
                        icon: "fa-check-circle",
                        title: "No Severe Alerts",
                        desc: "No significant weather alerts for your area.",
                        severity: "low"
                    },
                    {
                        icon: "fa-info-circle",
                        title: "Weather Advisory",
                        desc: "Check back regularly for updates on changing conditions.",
                        severity: "low"
                    }
                );
            }

            alertList.innerHTML = alerts.map(alert => `
      <div class="alert-item">
        <div class="alert-icon"><i class="fas ${alert.icon} severity-${alert.severity}"></i></div>
        <div class="alert-content">
          <div class="alert-title">${alert.title}</div>
          <div class="alert-desc">${alert.desc}</div>
          <div class="alert-date">Updated: Just now</div>
        </div>
      </div>
    `).join("");
        }

        function setPreferredCity() {
            const city = document.getElementById("cityInput").value;
            if (city) {
                document.getElementById("preferredCity").textContent = city;
                localStorage.setItem("preferredCity", city);

                const btn = document.querySelector('.btn-secondary');
                btn.innerHTML = '<i class="fas fa-check"></i> Preferred Set';
                btn.style.backgroundColor = 'var(--success)';
                btn.style.color = 'white';

                setTimeout(() => {
                    btn.innerHTML = '<i class="fas fa-heart"></i> Set as Preferred';
                    btn.style.backgroundColor = 'transparent';
                    btn.style.color = 'var(--primary)';
                }, 2000);

                const citySpan = document.getElementById("preferredCity");
                citySpan.classList.add('pulse');
                setTimeout(() => {
                    citySpan.classList.remove('pulse');
                }, 2000);
            } else {
                alert("Please enter a city first.");
            }
        }

        async function loadWeatherNews() {
            try {
                document.getElementById("countryNews").innerHTML = '<li><div class="loading"></div> Loading...</li>';
                document.getElementById("worldNews").innerHTML = '<li><div class="loading"></div> Loading...</li>';

                const countryNewsRes = await fetch(`https://newsapi.org/v2/top-headlines?country=in&q=weather&apiKey=${newsApiKey}`);
                const worldNewsRes = await fetch(`https://newsapi.org/v2/everything?q=weather&language=en&sortBy=publishedAt&pageSize=5&apiKey=${newsApiKey}`);

                const countryData = await countryNewsRes.json();
                const worldData = await worldNewsRes.json();

                const countryNewsList = document.getElementById("countryNews");
                const worldNewsList = document.getElementById("worldNews");

                countryNewsList.innerHTML = "";
                worldNewsList.innerHTML = "";

                if (countryData.articles && countryData.articles.length > 0) {
                    countryData.articles.slice(0, 5).forEach(article => {
                        const item = document.createElement("li");
                        item.innerHTML = `
            <a href="${article.url}" target="_blank">
              ${article.title}
              <span class="news-source">${article.source.name}</span>
            </a>
          `;
                        countryNewsList.appendChild(item);
                    });
                } else {
                    countryNewsList.innerHTML = '<li><i class="fas fa-info-circle"></i> No local weather news found</li>';
                }

                if (worldData.articles && worldData.articles.length > 0) {
                    worldData.articles.slice(0, 5).forEach(article => {
                        const item = document.createElement("li");
                        item.innerHTML = `
            <a href="${article.url}" target="_blank">
              ${article.title}
              <span class="news-source">${article.source.name}</span>
            </a>
          `;
                        worldNewsList.appendChild(item);
                    });
                } else {
                    worldNewsList.innerHTML = '<li><i class="fas fa-info-circle"></i> No global weather news found</li>';
                }
            } catch (error) {
                console.error("News fetch error:", error);
                document.getElementById("countryNews").innerHTML = `
        <li>
          <i class="fas fa-exclamation-triangle" style="color: var(--danger)"></i> 
          Failed to load news. Try refreshing the page.
        </li>
      `;
                document.getElementById("worldNews").innerHTML = `
        <li>
          <i class="fas fa-exclamation-triangle" style="color: var(--danger)"></i> 
          Failed to load news. Try refreshing the page.
        </li>
      `;
            }
        }

        window.onload = function () {
            createParticles();
            loadWeatherNews();

            const preferredCity = localStorage.getItem("preferredCity");
            if (preferredCity) {
                document.getElementById("preferredCity").textContent = preferredCity;
                document.getElementById("cityInput").value = preferredCity;
                getWeather();
            }

            const cards = document.querySelectorAll('.card');
            cards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.animation = `fadeIn 0.5s ease forwards ${index * 0.1}s`;
            });

        };
