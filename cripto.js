// CoinGecko: usamos /simple/price para precio, cambio 24h y market cap en USD.
const BASE = 'https://api.coingecko.com/api/v3/simple/price';

async function obtenerCripto(id) {
  const params = new URLSearchParams({
    ids: id,
    vs_currencies: 'usd',
    include_market_cap: 'true',
    include_24hr_change: 'true'
  });
  const res = await fetch(`${BASE}?${params.toString()}`);
  if (!res.ok) throw new Error('No se pudo obtener datos');
  const d = await res.json();
  const c = d[id];
  if (!c) throw new Error('Moneda no encontrada');
  return {
    precioUSD: c.usd,
    cambio24h: c.usd_24h_change,
    marketCap: c.usd_market_cap
  };
}

document.addEventListener('DOMContentLoaded', () => {
  const sel = document.getElementById('moneda');
  const btn = document.getElementById('btnBuscar');
  const out = document.getElementById('resultado');

  btn.addEventListener('click', async () => {
    out.innerHTML = 'Cargando...';
    try {
      const id = sel.value;
      const r = await obtenerCripto(id);
      out.innerHTML = `
        <h3>${sel.options[sel.selectedIndex].text}</h3>
        <p><strong>Precio en USD:</strong> $${r.precioUSD.toLocaleString('en-US', { maximumFractionDigits: 6 })}</p>
        <p><strong>Cambio 24h:</strong> ${r.cambio24h.toFixed(2)}%</p>
        <p><strong>Market Cap:</strong> $${Math.round(r.marketCap).toLocaleString('en-US')}</p>
      `;
    } catch (e) {
      out.innerHTML = `<p style="color: var(--danger);">${e.message}</p>`;
    }
  });
});
