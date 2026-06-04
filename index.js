function weather() {
  const data = JSON.parse(localStorage.getItem('data'));
  if (!data) {
    localStorage.setItem('data', JSON.stringify({
      weather: [{ main: "Clear" }],
      main: { temp: 24, humidity: 57 },
      wind: { speed: 4.22 },
      sys: { country: "DZ" },
      name: "Oran"
    }))
    weather();
    return
  }
  const weatherMain = data.weather[0].main;
  const weatherImages = {
    Clear: 'weather-icons/sun.svg',
    Clouds: 'weather-icons/clouds.png',
    Rain: 'weather-icons/rain.png',
    Drizzle: 'weather-icons/drizzle.png',
    Thunderstorm: 'weather-icons/thunderstorm.png',
    Snow: 'weather-icons/snow.png',
    Mist: 'weather-icons/mist.png',
  };

  const weatherHTML = `
  <div div class="input-header" >
        <input class="input-search js-input-search" type="text" placeholder="name of City" />
        <button class="search-btn js-search-btn">
          <img src="icons/icons8-search-100.png" />
        </button>
      </div >
      <div class="error">Invalid city name</div>
      <div class="weather">
      <div class="weather-temprateur">
        <img class="weather-img" src="${weatherImages[weatherMain]}" />
        <div>${Math.round(data.main.temp)}°C</div>
        <div> ${data.name} - ${data.sys.country}</div>
      </div>
      <div class="footer-header">
        <div class="humidity-side">
          <img src="icons/icons8-menu-100.png" />
          <div class="count">
            <div>${data.main.humidity}%</div>
            <div>Humidity</div>
          </div>
        </div>
        <div class="wind-speed-side">
          <img src="icons/icons8-air-100.png" />
          <div class="count">
            <div>${data.wind.speed} km/h</div>
            <div>wind Speed</div>
          </div>
        </div>
      </div>
      </div>`;
  document.querySelector('.js-weather-container').innerHTML = weatherHTML;
  document.querySelector('.weather').classList.add('visible');
  document.querySelector('.error').classList.remove('visible');

}
weather();
document.querySelector('.js-search-btn').addEventListener('click', () => {
  searchCity();
})
async function searchCity() {
  const inputName = document.querySelector('.js-input-search').value;
  const apiKey = '02b8524155c1de584747a897fbdc0c3f';
  const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${inputName}&appid=${apiKey}&units=metric`);
  if (response.status === 404) {
    document.querySelector('.weather').classList.remove('visible');
    document.querySelector('.error').classList.add('visible');
  } else {
    const data = await response.json();
    localStorage.setItem('data', JSON.stringify(data))
    weather();
  }
}







