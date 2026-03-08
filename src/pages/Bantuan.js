// ============================================================
// Bantuan.js — Bantuan Berbasis Koordinat
// ============================================================
import { t } from '../utils/i18n.js';
import { renderStatsCard } from '../components/StatsCard.js';
import { createMap } from '../components/MapView.js';
import { formatRupiah } from '../utils/mapHelpers.js';
import { showDonationModal } from '../components/DonationModal.js';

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

function renderNagariProgress(props) {
    const progress = Math.round((props.dana_terkumpul / props.target_dana) * 100);
    const deficit = props.target_dana - props.dana_terkumpul;
    const riskClass = `tag-${props.tingkat_risiko}`;

    return `
    <div class="feed-item" style="cursor: pointer;" data-nagari-id="${props.id}">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
        <div>
          <h4 style="font-size: 0.95rem; margin-bottom: 2px;">${props.nama}</h4>
          <span style="font-size: 0.75rem; color: var(--text-muted);">${props.kabupaten}</span>
        </div>
        <span class="tag ${riskClass}">${t(`risk.${props.tingkat_risiko}`)}</span>
      </div>

      <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted); margin-bottom: 6px;">
        <span>${t('bantuan.collected_short')}: ${formatRupiah(props.dana_terkumpul)}</span>
        <span>${t('bantuan.target')}: ${formatRupiah(props.target_dana)}</span>
      </div>
      <div class="progress-bar" style="margin-bottom: 10px;">
        <div class="progress-fill" style="width: ${progress}%"></div>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span style="font-size: 0.75rem; color: var(--text-muted);">👥 ${props.jumlah_donatur} donatur</span>
        <button class="btn btn-primary btn-sm donate-nagari-btn" data-nagari-id="${props.id}">
          💰 ${t('bantuan.donate_now')}
        </button>
      </div>
    </div>
  `;
}

function renderLeaderboard(features) {
    const sorted = [...features].sort((a, b) => {
        const defA = a.properties.target_dana - a.properties.dana_terkumpul;
        const defB = b.properties.target_dana - b.properties.dana_terkumpul;
        return defB - defA;
    });

    return sorted.map((f, i) => {
        const props = f.properties;
        const deficit = props.target_dana - props.dana_terkumpul;
        return `
      <div class="leaderboard-item">
        <div class="leaderboard-rank">#${i + 1}</div>
        <div style="flex: 1;">
          <div style="font-weight: 600; font-size: 0.85rem;">${props.nama}</div>
          <div style="font-size: 0.72rem; color: var(--text-muted);">${props.kabupaten}</div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 0.85rem; font-weight: 700; color: var(--status-danger);">${formatRupiah(deficit)}</div>
          <div style="font-size: 0.68rem; color: var(--text-muted);">${t('bantuan.deficit')}</div>
        </div>
      </div>
    `;
    }).join('');
}

export async function renderBantuan(container) {
    const data = await loadGeoJSON();
    const features = data?.features || [];

    const totalCollected = features.reduce((sum, f) => sum + f.properties.dana_terkumpul, 0);
    const totalDonors = features.reduce((sum, f) => sum + f.properties.jumlah_donatur, 0);

    container.innerHTML = `
    <div class="page-header">
      <h1>💰 ${t('bantuan.title')}</h1>
      <p>${t('bantuan.subtitle')}</p>
    </div>

    <div class="stats-grid">
      ${renderStatsCard({ icon: '💰', label: t('bantuan.collected'), value: formatRupiah(totalCollected), trend: '+12% bulan ini', trendDirection: 'up', colorClass: 'teal' })}
      ${renderStatsCard({ icon: '👥', label: t('bantuan.donors'), value: totalDonors.toLocaleString(), trend: '+42 minggu ini', trendDirection: 'up', colorClass: 'blue' })}
      ${renderStatsCard({ icon: '🏘️', label: t('bantuan.nagari_helped'), value: features.length, colorClass: 'purple' })}
    </div>

    <div class="layout-split">
      <div>
        <div class="section-title">Peta Fundraising</div>
        <div class="map-container" id="bantuan-map" style="height: 300px; margin-bottom: 20px;"></div>

        <div class="section-title">${t('bantuan.leaderboard')}</div>
        <div class="glass-card" style="padding: 8px 12px;">
          ${renderLeaderboard(features)}
        </div>
      </div>

      <div>
        <div class="section-title">Nagari</div>
        ${features.map(f => renderNagariProgress(f.properties)).join('')}
      </div>
    </div>
  `;

    // Init map
    if (data) {
        createMap('bantuan-map', {
            geojsonData: data,
            zoom: 10,
            onFeatureClick: (feature) => {
                showDonationModal(feature.properties);
            },
        });
    }

    // Donate button handlers
    container.querySelectorAll('.donate-nagari-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = btn.dataset.nagariId;
            const feature = features.find(f => f.properties.id === id);
            if (feature) showDonationModal(feature.properties);
        });
    });

    // Listen for donate-nagari events from map popups
    const donateHandler = (e) => {
        const id = e.detail;
        const feature = features.find(f => f.properties.id === id);
        if (feature) showDonationModal(feature.properties);
    };
    window.addEventListener('donate-nagari', donateHandler);
}
