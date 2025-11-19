const BASE = 'https://pokeapi.co/api/v2/pokemon';

async function buscarPokemon(idOname) {
  const res = await fetch(`${BASE}/${encodeURIComponent(idOname.toLowerCase())}`);
  if (!res.ok) throw new Error('Pokémon no encontrado');
  const d = await res.json();
  const sprite = d.sprites?.other?.['official-artwork']?.front_default || d.sprites?.front_default || '';
  const tipos = Array.isArray(d.types) ? d.types.map(t => t.type?.name).join(', ') : 'N/D';
  return {
    nombre: d.name,
    tipo: tipos,
    peso: (d.weight / 10).toFixed(1), // hg -> kg
    img: sprite
  };
}

document.addEventListener('DOMContentLoaded', () => {
  const inp = document.getElementById('poke');
  const btn = document.getElementById('btnBuscar');
  const out = document.getElementById('resultado');

  btn.addEventListener('click', async () => {
    out.innerHTML = 'Cargando...';
    try {
      const q = inp.value.trim();
      if (!q) throw new Error('Ingresa un nombre o ID');
      const r = await buscarPokemon(q);
      out.innerHTML = `
        <h3>${r.nombre}</h3>
        <div class="input-row">
          ${r.img ? `<img class="img-thumb" src="${r.img}" alt="${r.nombre}">` : ''}
          <div>
            <p><strong>Tipo:</strong> ${r.tipo}</p>
            <p><strong>Peso:</strong> ${r.peso} kg</p>
          </div>
        </div>
      `;
    } catch (e) {
      out.innerHTML = `<p style="color: var(--danger);">${e.message}</p>`;
    }
  });
});
