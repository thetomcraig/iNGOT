(function () {

  /**
   * Fill in the weather icon button at runtime.
   *
   * The page renders with an empty image; this script fetches the current
   * WMO weather code and the weather_icon_mapping.json lookup table, then
   * sets the button's image to the matching /static/weather-icons/ file.
   */

  function applyIcon(mapping, code) {
    var img = document.getElementById("weather-icon");
    if (!img || !mapping) {
      return;
    }

    var iconFile = mapping[String(code)];
    if (iconFile) {
      img.src = "/static/weather-icons/" + iconFile;
    }
  }

  function loadWeatherIcon() {
    var mappingRequest = new XMLHttpRequest();

    mappingRequest.open("GET", "/api/weather_icon_mapping", true);
    mappingRequest.onreadystatechange = function () {
      if (mappingRequest.readyState !== 4 || mappingRequest.status !== 200) {
        return;
      }

      var weatherRequest = new XMLHttpRequest();
      weatherRequest.open("GET", "/api/weather", true);
      weatherRequest.onreadystatechange = function () {
        if (weatherRequest.readyState !== 4 || weatherRequest.status !== 200) {
          return;
        }

        try {
          applyIcon(
            JSON.parse(mappingRequest.responseText),
            JSON.parse(weatherRequest.responseText).code
          );
        } catch (e) {
          // Leave the icon empty if either payload is malformed.
        }
      };
      weatherRequest.send(null);
    };

    mappingRequest.send(null);
  }

  if (window.addEventListener) {
    window.addEventListener("load", loadWeatherIcon, false);
  } else if (window.attachEvent) {
    window.attachEvent("onload", loadWeatherIcon);
  } else {
    window.onload = loadWeatherIcon;
  }
}());
