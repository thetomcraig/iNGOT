// Weather icon handler for mapping Open-Meteo weather codes to icons
(function () {
  // Mapping of Open-Meteo weather codes to weather-icons class names
  // Based on https://open-meteo.com/en/docs
  const weatherCodeMapping = {
    // Clear sky
    0: "wi-day-sunny",
    
    // Mainly clear, partly cloudy, and overcast
    1: "wi-day-cloudy",
    2: "wi-cloudy",
    3: "wi-overcast",
    
    // Fog and depositing rime fog
    45: "wi-fog",
    48: "wi-fog",
    
    // Drizzle
    51: "wi-sprinkle",
    53: "wi-sprinkle",
    55: "wi-sprinkle",
    
    // Freezing drizzle
    56: "wi-sleet",
    57: "wi-sleet",
    
    // Rain
    61: "wi-rain",
    63: "wi-rain",
    65: "wi-rain",
    
    // Freezing rain
    66: "wi-sleet",
    67: "wi-sleet",
    
    // Shower rain
    71: "wi-showers",
    73: "wi-showers",
    75: "wi-showers",
    
    // Freezing showers
    77: "wi-sleet",
    
    // Snow
    80: "wi-snow",
    81: "wi-snow",
    82: "wi-snow",
    
    // Snow showers
    85: "wi-snow-wind",
    86: "wi-snow-wind",
    
    // Thunderstorm
    95: "wi-thunderstorm",
    
    // Thunderstorm with hail
    96: "wi-thunderstorm",
    99: "wi-thunderstorm"
  };

  // Function to get weather icon class based on weather code
  function getWeatherIconClass(weatherCode) {
    // Handle special case for night time (weather codes 100-102, 103-105)
    // For simplicity, we'll just use the day version
    return weatherCodeMapping[weatherCode] || "wi-day-sunny";
  }

  // Function to fetch weather data and update the icon
  async function updateWeatherIcon() {
    try {
      const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=34.17&longitude=-118.26&current=temperature_2m,weather_code&hourly=temperature_2m,precipitation_probability,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&temperature_unit=fahrenheit&timezone=auto');
      
      if (!response.ok) {
        console.error('Failed to fetch weather data');
        return;
      }
      
      const data = await response.json();
      const currentWeatherCode = data.current.weather_code;
      
      // Get the appropriate weather icon class
      const iconClass = getWeatherIconClass(currentWeatherCode);
      
      // Update the weather icon button if it exists
      const weatherButton = document.getElementById('weather-icon-button');
      if (weatherButton) {
        // Update the image source to use the weather icon from the weather-icons library
        const weatherIcon = weatherButton.querySelector('img');
        if (weatherIcon) {
          // For this implementation, we'll use the weather icon from the library
          // This is a simplified approach - in a real implementation, 
          // you'd have proper weather icon assets or use the CSS icons
          weatherIcon.src = `/static/weather-icons/${iconClass}.svg`;
        }
      }
    } catch (error) {
      console.error('Error updating weather icon:', error);
    }
  }

  // Initialize weather icon handling when the page loads
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateWeatherIcon);
  } else {
    updateWeatherIcon();
  }

  // Optionally set up a periodic refresh (every hour)
  setInterval(updateWeatherIcon, 60 * 60 * 1000);
})();