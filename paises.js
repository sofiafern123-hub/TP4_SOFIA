const BASE = 'https://restcountries.com/v3.1/name';

async function buscarPais(nombre) {
  const res = await fetch(`${BASE}/${encodeURIComponent(nombre)}?fullText=true`);
  if (!res.ok) throw new Error('País no encontrado');
  const [d] = await res.json();
  return {
    nombre: d.name?.common ?? 'Desconocido',
    capital: Array.isArray(d.capital) ? d.capital[0] : d.capital ?? 'Sin capital',
    poblacion: d.population?.toLocaleString('es-ES') ?? 'N/D',
    bandera: d.flags?.png ?? d.flags?.svg ?? ''
  };
}

document.addEventListener('DOMContentLoaded', () => {
  const inp = document.getElementById('pais');
  const btn = document.getElementById('btnBuscar');
  const out = document.getElementById('resultado');

  btn.addEventListener('click', async () => {
    out.innerHTML = 'Cargando...';
    try {
      const pais = inp.value.trim();
      if (!pais) throw new Error('Ingresa un país');
      const r = await buscarPais(pais);
      out.innerHTML = `
        <h3>${r.nombre}</h3>
        <div class="input-row">
          ${r.bandera ? `<img class="img-thumb" src="${r.bandera}" alt="Bandera">` : ''}
          <div>
            <p><strong>Capital:</strong> ${r.capital}</p>
            <p><strong>Población:</strong> ${r.poblacion}</p>
          </div>
        </div>
      `;
    } catch (e) {
      out.innerHTML = `<p style="color: var(--danger);">${e.message}</p>`;
    }
  });
});
