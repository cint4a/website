// ============================================================
// Hotline.js — Hotline Partisipatif
// ============================================================
import { t } from '../utils/i18n.js';
import { renderStatsCard } from '../components/StatsCard.js';
import { createMap, addMarker } from '../components/MapView.js';

const sampleReports = [
    {
        id: 1,
        sender: 'Bunda Ratna',
        initials: 'BR',
        time: '14:32',
        timeAgo: '8 menit lalu',
        kategori: 'Awas',
        gps: [-0.42, 100.57],
        message: 'Air sungai naik sangat cepat, sudah meluap ke jalan utama desa. Warga mulai mengungsi ke dataran tinggi.',
        status: 'escalated',
        nagari: 'Nagari Sungai Tarab',
    },
    {
        id: 2,
        sender: 'Bunda Yuni',
        initials: 'BY',
        time: '14:15',
        timeAgo: '25 menit lalu',
        kategori: 'Waspada',
        gps: [-0.25, 100.33],
        message: 'Hujan sangat deras sudah 3 jam tanpa henti. Sungai mulai keruh dan debunya meningkat.',
        status: 'verified',
        nagari: 'Nagari Lasi',
    },
    {
        id: 3,
        sender: 'Bunda Fitri',
        initials: 'BF',
        time: '13:48',
        timeAgo: '52 menit lalu',
        kategori: 'Siaga',
        gps: [-0.49, 100.72],
        message: 'Terdengar suara gemuruh dari hulu sungai. Warga diminta waspada dan siap-siap evakuasi.',
        status: 'realtime',
        nagari: 'Nagari Salimpaung',
    },
    {
        id: 4,
        sender: 'Pak Dedi',
        initials: 'PD',
        time: '12:30',
        timeAgo: '2 jam lalu',
        kategori: 'Waspada',
        gps: [-0.43, 100.55],
        message: 'Tanah longsor kecil di tebing sungai dekat jembatan. Retakan semakin lebar.',
        status: 'verified',
        nagari: 'Nagari Sungai Tarab',
    },
    {
        id: 5,
        sender: 'Bunda Siti',
        initials: 'BS',
        time: '11:15',
        timeAgo: '3 jam lalu',
        kategori: 'Siaga',
        gps: [-0.26, 100.35],
        message: 'Level air sungai meningkat 30cm dari normal. Kami pantau terus perkembangannya.',
        status: 'verified',
        nagari: 'Nagari Lasi',
    },
];

function getKategoriColor(kat) {
    const colors = { Awas: '#ef4444', Waspada: '#f59e0b', Siaga: '#0ea5e9' };
    return colors[kat] || '#64748b';
}

function getStatusKey(status) {
    const map = { verified: 'status.verified', escalated: 'status.escalated', realtime: 'status.realtime' };
    return map[status] || status;
}

function renderChatItem(report) {
    const color = getKategoriColor(report.kategori);
    return `
    <div class="chat-item">
      <div class="chat-avatar">${report.initials}</div>
      <div class="chat-body">
        <div>
          <span class="chat-sender">${report.sender}</span>
          <span class="chat-time">${report.time} · ${report.timeAgo}</span>
        </div>
        <div style="margin: 4px 0;">
          <span class="tag" style="background: ${color}20; color: ${color};">${report.kategori}</span>
          <span style="font-size: 0.72rem; color: var(--text-muted); margin-left: 6px;">📍 ${report.nagari}</span>
        </div>
        <div class="chat-message">${report.message}</div>
        <div style="display: flex; align-items: center; gap: 8px; margin-top: 6px;">
          <span class="chat-status ${report.status}">
            ${report.status === 'verified' ? '✓' : report.status === 'escalated' ? '⚡' : '●'}
            ${t(getStatusKey(report.status))}
          </span>
          <span style="font-size: 0.68rem; color: var(--text-muted); font-family: monospace;">
            ${report.gps[0].toFixed(4)}, ${report.gps[1].toFixed(4)}
          </span>
        </div>
      </div>
    </div>
  `;
}

export function renderHotline(container) {
    container.innerHTML = `
    <div class="page-header">
      <h1>📞 ${t('hotline.title')}</h1>
      <p>${t('hotline.subtitle')}</p>
    </div>

    <div class="stats-grid">
      ${renderStatsCard({ icon: '📋', label: t('hotline.today'), value: sampleReports.length, trend: '+3 dari kemarin', trendDirection: 'up', colorClass: 'red' })}
      ${renderStatsCard({ icon: '⏱️', label: t('hotline.response'), value: '4.2 min', trend: '-1.5 min', trendDirection: 'up', colorClass: 'teal' })}
      ${renderStatsCard({ icon: '👥', label: t('hotline.active_ops'), value: '8', colorClass: 'blue' })}
    </div>

    <div class="layout-split">
      <div>
        <div class="section-title" style="display: flex; justify-content: space-between; align-items: center;">
          <span>Timeline Laporan</span>
          <span style="font-size: 0.7rem; color: var(--accent-teal); font-weight: 400; text-transform: none; letter-spacing: 0;">● Live</span>
        </div>
        <div class="glass-card" style="padding: 8px 16px; max-height: 500px; overflow-y: auto;">
          ${sampleReports.map(renderChatItem).join('')}
        </div>
      </div>

      <div>
        <div class="section-title">Peta Laporan</div>
        <div class="map-container" id="hotline-map" style="height: 300px; margin-bottom: 16px;"></div>

        <div class="glass-card" style="text-align: center; padding: 24px;">
          <div style="font-size: 2rem; margin-bottom: 8px;">📱</div>
          <h4 style="margin-bottom: 6px;">${t('hotline.connect')}</h4>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 14px;">${t('hotline.connect_desc')}</p>
          <button class="btn btn-secondary" style="width: 100%; justify-content: center;">
            💬 WhatsApp Gateway Setup
          </button>
        </div>
      </div>
    </div>
  `;

    // Init mini-map with markers
    const map = createMap('hotline-map', {
        center: [-0.4, 100.5],
        zoom: 9,
        mini: true,
    });

    if (map) {
        sampleReports.forEach(report => {
            const color = getKategoriColor(report.kategori);
            addMarker(map, report.gps[0], report.gps[1], {
                color,
                popup: `<b>${report.sender}</b><br>${report.kategori}<br><small>${report.message.slice(0, 80)}...</small>`,
            });
        });
    }
}
