// Requiere una API key de OpenWeather. Reemplaza 'TU_API_KEY_AQUI'.
const OPENWEATHER_KEY = 'TU_API_KEY_AQUI';
const BASE = 'https://api.openweathermap.org/data/2.5/weather';

function kelvinToCelsius(k) {
  return (k - 273.15).toFixed(1);
}

async function buscarClima(ciudad) {
  const url = `${BASE}?q=${encodeURIComponent(ciudad)}&appid=${OPENWEATHER_KEY}&lang=es`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Ciudad no encontrada');
  const data = await res.json();
  return {
    temp: kelvinToCelsius(data.main.temp),
    hum: data.main.humidity,
    desc: data.weather?.[0]?.description ?? 'Sin descripción',
    icon: data.weather?.[0]?.icon ?? null,
    nombre: data.name
  };
}

document.addEventListener('DOMContentLoaded', () => {
  const inp = document.getElementById('ciudad');
  const btn = document.getElementById('btnBuscar');
  const out = document.getElementById('resultado');

  btn.addEventListener('click', async () => {
    out.innerHTML = 'Cargando...';
    try {
      const ciudad = inp.value.trim();
      if (!ciudad) throw new Error('Ingresa una ciudad');
      const r = await buscarClima(ciudad);
      const iconUrl = r.icon ? `https://openweathermap.org/img/wn/${r.icon}@2x.png` : '';
      out.innerHTML = `
        <h3>${r.nombre}</h3>
        <div class="input-row">
          ${iconUrl ? `<img class="img-thumb" src="${iconUrl}" alt="icono clima">` : ''}
          <div>
            <p><strong>Temperatura:</strong> ${r.temp} °C</p>
            <p><strong>Humedad:</strong> ${r.hum} %</p>
            <p><strong>Descripción:</strong> ${r.desc}</p>
          </div>
        </div>
      `;
    } catch (e) {
      out.innerHTML = `<p style="color: var(--danger);">${e.message}</p>`;
    }
  });
});
