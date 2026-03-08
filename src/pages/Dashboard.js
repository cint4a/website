// ============================================================
// Dashboard.js — Peta Kerentanan Nasional
// ============================================================
import { t } from '../utils/i18n.js';
import { renderStatsCard } from '../components/StatsCard.js';
import { createMap } from '../components/MapView.js';
import { mockReports, mockAssistance, getStatusSymbol, getAssistancePinColor } from '../mockData.js';

let geojsonData = null;

async function loadGeoJSON() {
  if (geojsonData) return geojsonData;
  try {
    const res = await fetch('./public/data/nagari.geojson');
    geojsonData = await res.json();
    return geojsonData;
  } catch (e) {
    console.error('Failed to load GeoJSON:', e);
    return null;
  }
}

export async function renderDashboard(container) {
  const data = await loadGeoJSON();

  // Calculate stats
  const totalNagari = data?.features?.length || 0;
  const totalReports = data?.features?.reduce((sum, f) => sum + (f.properties.laporan_aktif || 0), 0) || 0;
  const totalOps = data?.features?.reduce((sum, f) => sum + (f.properties.operator_wews || 0), 0) || 0;

  container.innerHTML = `
    <div class="page-header">
      <h1>🗺️ ${t('dashboard.title')}</h1>
      <p>${t('dashboard.subtitle')}</p>
    </div>

    <div class="stats-grid">
      ${renderStatsCard({ icon: '🏘️', label: t('dashboard.nagari_monitored'), value: totalNagari, trend: '+2 bulan ini', trendDirection: 'up', colorClass: 'teal' })}
      ${renderStatsCard({ icon: '⚠️', label: t('dashboard.avg_risk'), value: 'Sedang', colorClass: 'amber' })}
      ${renderStatsCard({ icon: '📋', label: t('dashboard.active_reports'), value: totalReports, trend: '+5 hari ini', trendDirection: 'up', colorClass: 'red' })}
      ${renderStatsCard({ icon: '👥', label: t('dashboard.operators'), value: totalOps, trend: '+3 bulan ini', trendDirection: 'up', colorClass: 'blue' })}
    </div>

    <div class="search-bar">
      <span class="search-icon">🔍</span>
      <input type="text" placeholder="${t('dashboard.search')}" id="nagari-search" />
    </div>

    <div class="map-container" id="dashboard-map" style="height: calc(100vh - 360px); min-height: 350px;"></div>
  `;

  // Init map
  if (data) {
    const { map, geojsonLayer } = createMap('dashboard-map', {
      geojsonData: data,
      zoom: 10,
    });

    if (map) {
      // Layer 3 & 4 (Mock Data)
      const laporanLayer = L.layerGroup();
      mockReports.forEach(r => {
        const iconHTML = `<div style="font-size: 24px; text-shadow: 0 2px 4px rgba(0,0,0,0.3);">${getStatusSymbol(r.status)}</div>`;
        const icon = L.divIcon({ html: iconHTML, className: '', iconSize: [24, 24], iconAnchor: [12, 12] });
        L.marker([r.lat, r.lng], { icon })
          .bindPopup(`<div style="padding:4px;"><h4 style="margin:0 0 4px;font-size:14px">${r.nama_lokasi}</h4><p style="margin:0;font-size:12px">${r.description}</p><span style="font-size:10px;color:#64748b">${r.waktu}</span></div>`)
          .addTo(laporanLayer);

        // Mock Geofencing Radius untuk status darurat (2km)
        if (r.status === 'darurat') {
          L.circle([r.lat, r.lng], {
            color: 'red',
            fillColor: '#f03',
            fillOpacity: 0.15,
            radius: 2000,
            dashArray: '5, 5'
          }).addTo(laporanLayer);
        }
      });

      const bantuanLayer = L.layerGroup();
      mockAssistance.forEach(a => {
        const color = getAssistancePinColor(a.status);
        const iconHTML = `<div style="width: 18px; height: 18px; background: ${color}; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"></div>`;
        const icon = L.divIcon({ html: iconHTML, className: '', iconSize: [18, 18], iconAnchor: [9, 9] });
        L.marker([a.lat, a.lng], { icon })
          .bindPopup(`<div style="padding:4px;"><h4 style="margin:0 0 4px;font-size:14px">${a.nama_bantuan}</h4><p style="margin:0;font-size:12px">${a.deskripsi}</p></div>`)
          .addTo(bantuanLayer);
      });

      // Add to map
      laporanLayer.addTo(map);
      bantuanLayer.addTo(map);

      // Add Layer Control
      const overlayMaps = {
        "⚠️ Laporan Warga (W-EWS)": laporanLayer,
        "📌 Titik Bantuan": bantuanLayer,
      };
      if (geojsonLayer) {
        overlayMaps["🔴 Zona Kerentanan (InaRISK)"] = geojsonLayer;
      }

      L.control.layers(null, overlayMaps, { collapsed: false, position: 'topright' }).addTo(map);

      // Implementasi Filter Spasial
      setTimeout(() => {
        const searchInput = document.getElementById('nagari-search');
        if (searchInput && geojsonLayer) {
          searchInput.addEventListener('input', (e) => {
            const val = e.target.value.toLowerCase();
            geojsonLayer.eachLayer(layer => {
              if (!layer.feature.properties) return;
              const name = (layer.feature.properties.nama || '').toLowerCase();
              if (name.includes(val)) {
                layer.setStyle({ fillOpacity: 0.35, opacity: 0.8 });
              } else {
                layer.setStyle({ fillOpacity: 0.02, opacity: 0.1 });
              }
            });
          });
        }
      }, 500);
    }
  }
}
