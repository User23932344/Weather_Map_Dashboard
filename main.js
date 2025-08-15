const map = L.map('map', {zoomControl:false}).setView([53.90567 , 27.57061], 5);

L.control.zoom({ position: 'bottomright' }).addTo(map);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

const cities = [
    { name: 'Минск', coords: [53.90567 , 27.57061], temp: 19, status: 'Переменная облачность', icon: 'icons/cloud.svg' },
    { name: 'Гродно', coords: [53.68385, 23.84542], temp: 21, status: 'Дождь', icon: 'icons/rain.svg' },
    { name: 'Гомель', coords: [52.42236, 31.01067], temp: 20, status: 'Cолнечно', icon: 'icons/sun.svg' },
    { name: 'Могилев', coords: [53.90898, 30.35142], temp: 19, status: 'Переменная облачность', icon: 'icons/cloud.svg' },
    { name: 'Витебск', coords: [55.18682, 30.19641 ], temp: 17, status: 'Переменная облачность', icon: 'icons/cloud.svg' },
    { name: 'Брест', coords: [52.08559, 23.71292], temp: 21, status: 'Гроза', icon: 'icons/storm.svg' },
  ];

  function updateWeather(city) {
    const panel = document.getElementById('weather-panel');
    panel.classList.remove('hidden');
    const iconEl = document.getElementById('icon');
  
    panel.querySelector('#city-name').textContent = city.name;
    panel.querySelector('#temp').textContent = city.temp + '°';
    panel.querySelector('#status').textContent = city.status;
  
    iconEl.style.display = city.icon ? 'inline' : 'none';
    if (city.icon) iconEl.src = city.icon;
  
    panel.className = 'weather-panel ' + 
  (city.status.includes('Cолнечно') || city.status.includes('Солнечно') ? 'sunny' :
   city.status.includes('Дождь') ? 'rainy' :
   city.status.includes('Гроза') ? 'stormy' : 'cloudy');
  }

  cities.forEach(city => {
    L.marker(city.coords)
      .addTo(map)
      .on('click', () => updateWeather(city));
  });
  