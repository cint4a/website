// ============================================================
// mapHelpers.js — GeoJSON styling, popups, Leaflet utilities
// ============================================================
import { t } from './i18n.js';

const riskColors = {
  tinggi: '#ef4444',
  sedang: '#f59e0b',
  rendah: '#22c55e',
};

export function nagariStyle(feature) {
  const risk = feature.properties.tingkat_risiko;
  const color = riskColors[risk] || '#64748b';
  return {
    fillColor: color,
    fillOpacity: 0.35,
    color: color,
    weight: 2,
    opacity: 0.8,
  };
}

export function nagariHighlightStyle(feature) {
  const risk = feature.properties.tingkat_risiko;
  const color = riskColors[risk] || '#64748b';
  return {
    fillColor: color,
    fillOpacity: 0.55,
    color: '#fff',
    weight: 3,
    opacity: 1,
  };
}

export function formatRupiah(num) {
  if (num >= 1_000_000_000) return `Rp ${(num / 1_000_000_000).toFixed(1)}M`;
  if (num >= 1_000_000) return `Rp ${(num / 1_000_000).toFixed(0)}jt`;
  if (num >= 1_000) return `Rp ${(num / 1_000).toFixed(0)}rb`;
  return `Rp ${num}`;
}

export function createNagariPopup(props) {
  const riskLabel = t(`risk.${props.tingkat_risiko}`);
  const riskClass = `tag-${props.tingkat_risiko}`;
  return `
    <div style="min-width: 200px;">
      <h4 style="margin: 0 0 8px; font-size: 1rem; font-weight: 700;">${props.nama}</h4>
      <div style="display: flex; gap: 6px; margin-bottom: 8px;">
        <span class="tag ${riskClass}">${riskLabel}</span>
      </div>
      <table style="width: 100%; font-size: 0.8rem; border-collapse: collapse;">
        <tr><td style="color: #64748b; padding: 3px 8px 3px 0;">${t('popup.kabupaten')}</td><td style="font-weight: 600; color: #0f172a;">${props.kabupaten}</td></tr>
        <tr><td style="color: #64748b; padding: 3px 8px 3px 0;">${t('popup.populasi')}</td><td style="font-weight: 600; color: #0f172a;">${props.populasi.toLocaleString()}</td></tr>
        <tr><td style="color: #64748b; padding: 3px 8px 3px 0;">${t('popup.laporan')}</td><td style="font-weight: 600; color: #0f172a;">${props.laporan_aktif}</td></tr>
        <tr><td style="color: #64748b; padding: 3px 8px 3px 0;">${t('popup.operator')}</td><td style="font-weight: 600; color: #0f172a;">${props.operator_wews}</td></tr>
      </table>
      <button class="btn btn-primary btn-sm" style="width: 100%; margin-top: 10px; justify-content: center;" onclick="window.dispatchEvent(new CustomEvent('donate-nagari', { detail: '${props.id}' }))">
        💰 ${t('dashboard.donate')}
      </button>
    </div>
  `;
}

export function getRiskBackground(risk) {
  return riskColors[risk] || '#64748b';
}

// Dark map tile
export const darkTileUrl = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
export const darkTileAttribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>';

// Satellite tile (fallback)
export const satelliteTileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
export const satelliteTileAttribution = '&copy; Esri';
