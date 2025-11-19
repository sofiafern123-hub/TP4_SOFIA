const BASE = 'https://rickandmortyapi.com/api/character';

async function buscarPersonaje(id) {
  const res = await fetch(`${BASE}/${id}`);
  if (!res.ok) throw new Error('Personaje no encontrado');
  const d = await res.json();
  return {
    nombre: d.name,
    estado: d.status, // Alive | Dead | unknown
    especie: d.species,
    img: d.image
  };
}

document.addEventListener('DOMContentLoaded', () => {
  const inp = document.getElementById('rickId');
  const btn = document.getElementById('btnBuscar');
  const out = document.getElementById('resultado');

  btn.addEventListener('click', async () => {
    out.innerHTML = 'Cargando...';
    try {
      const id = parseInt(inp.value, 10);
      if (!id) throw new Error('Ingresa un ID válido');
      const r = await buscarPersonaje(id);
      out.innerHTML = `
        <h3>${r.nombre}</h3>
        <div class="input-row">
          ${r.img ? `<img class="img-thumb" src="${r.img}" alt="${r.nombre}">` : ''}
          <div>
            <p><strong>Estado:</strong> ${r.estado}</p>
            <p><strong>Especie:</strong> ${r.especie}</p>
          </div>
        </div>
      `;
    } catch (e) {
      out.innerHTML = `<p style="color: var(--danger);">${e.message}</p>`;
    }
  });
});
