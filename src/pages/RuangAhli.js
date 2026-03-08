// ============================================================
// RuangAhli.js — Ruang Ahli Open-Source
// ============================================================
import { t } from '../utils/i18n.js';
import { renderStatsCard } from '../components/StatsCard.js';

const sampleContributions = [
  {
    id: 1,
    judul: 'Analisis Pola Aliran Sungai Lembang',
    penulis: 'Dr. Rina Fitri',
    institusi: 'Universitas Andalas',
    tanggal: '2026-03-01',
    kategori: 'Hidrologi',
    nagari: 'Nagari Sungai Tarab',
    desc: 'Studi hidrologi yang memetakan pola aliran dan debit sungai di kawasan rawan banjir bandang Nagari Sungai Tarab.'
  },
  {
    id: 2,
    judul: 'Pemetaan Tanah Longsor Agam',
    penulis: 'Prof. Ahmad Zaki',
    institusi: 'ITB',
    tanggal: '2026-02-25',
    kategori: 'Geologi',
    nagari: 'Nagari Lasi',
    desc: 'Identifikasi zona rawan longsor yang berkontribusi pada risiko banjir bandang di Nagari Lasi, Kabupaten Agam.'
  },
  {
    id: 3,
    judul: 'Kearifan Lokal Antisipasi Bencana',
    penulis: 'Dr. Dina Mariani',
    institusi: 'UNP',
    tanggal: '2026-02-20',
    kategori: 'Sosial',
    nagari: 'Nagari Salimpaung',
    desc: 'Dokumentasi pengetahuan tradisional masyarakat nagari dalam mengantisipasi banjir bandang dan bencana alam.'
  },
  {
    id: 4,
    judul: 'Sistem Sensor IoT untuk EWS',
    penulis: 'Ir. Budi Santoso',
    institusi: 'BRIN',
    tanggal: '2026-02-15',
    kategori: 'Teknologi',
    nagari: 'Nagari Sungai Tarab',
    desc: 'Desain prototipe sensor IoT untuk early warning system berbasis tinggi muka air dan curah hujan.'
  },
  {
    id: 5,
    judul: 'Model Prediksi Curah Hujan Ekstrem',
    penulis: 'Dr. Maya Sari',
    institusi: 'BMKG',
    tanggal: '2026-02-10',
    kategori: 'Hidrologi',
    nagari: 'Nagari Lasi',
    desc: 'Model machine learning untuk prediksi curah hujan ekstrem di wilayah Sumatera Barat berbasis data historis.'
  },
  {
    id: 6,
    judul: 'Evaluasi Struktur Rumah Tahan Banjir',
    penulis: 'Ir. Hendra Wijaya',
    institusi: 'Universitas Bung Hatta',
    tanggal: '2026-02-05',
    kategori: 'Teknologi',
    nagari: 'Nagari Salimpaung',
    desc: 'Penilaian kerentanan struktur bangunan terhadap banjir bandang dan rekomendasi perkuatan.'
  },
];

const categories = ['all', 'Hidrologi', 'Geologi', 'Sosial', 'Teknologi'];
let activeFilter = 'all';

function getCategoryColor(cat) {
  const colors = { Hidrologi: '#0ea5e9', Geologi: '#f59e0b', Sosial: '#8b5cf6', Teknologi: '#00d4aa' };
  return colors[cat] || '#64748b';
}

function renderContribution(item) {
  const color = getCategoryColor(item.kategori);
  return `
    <div class="feed-item">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
        <div>
          <h4 style="font-size: 0.95rem; margin-bottom: 4px;">${item.judul}</h4>
          <div style="font-size: 0.8rem; color: var(--text-secondary);">
            ${item.penulis} · <span style="color: var(--text-muted);">${item.institusi}</span>
          </div>
        </div>
        <span class="tag" style="background: ${color}20; color: ${color}; flex-shrink: 0; margin-left: 12px;">${item.kategori}</span>
      </div>
      <p style="font-size: 0.83rem; color: var(--text-secondary); margin-bottom: 8px;">${item.desc}</p>
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span style="font-size: 0.72rem; color: var(--text-muted);">📍 ${item.nagari} · 📅 ${item.tanggal}</span>
      </div>
    </div>
  `;
}

function showContribModal() {
  const html = `
    <div class="modal-overlay active" id="contrib-modal">
      <div class="modal-content">
        <div class="modal-header">
          <h3>📝 ${t('modal.contrib.title')}</h3>
          <button class="modal-close" onclick="document.getElementById('contrib-modal')?.remove()">✕</button>
        </div>
        <div style="margin-bottom: 14px;">
          <label class="form-label">${t('modal.contrib.judul')}</label>
          <input type="text" class="form-input" placeholder="Judul penelitian / kontribusi" />
        </div>
        <div style="margin-bottom: 14px;">
          <label class="form-label">${t('modal.contrib.desc')}</label>
          <textarea class="form-input" rows="3" placeholder="Deskripsi singkat kontribusi..."></textarea>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px;">
          <div>
            <label class="form-label">${t('modal.contrib.kategori')}</label>
            <select class="form-select">
              <option>Hidrologi</option>
              <option>Geologi</option>
              <option>Sosial</option>
              <option>Teknologi</option>
            </select>
          </div>
          <div>
            <label class="form-label">${t('modal.contrib.nagari')}</label>
            <select class="form-select">
              <option>Nagari Sungai Tarab</option>
              <option>Nagari Lasi</option>
              <option>Nagari Salimpaung</option>
            </select>
          </div>
        </div>
        <div style="margin-bottom: 20px;">
          <label class="form-label">File Upload</label>
          <div style="border: 2px dashed var(--border-glass); border-radius: var(--radius-sm); padding: 24px; text-align: center; color: var(--text-muted); font-size: 0.83rem;">
            📎 Drag & drop file atau klik untuk upload<br><span style="font-size: 0.72rem;">(PDF, DOCX, maks. 10MB)</span>
          </div>
        </div>
        <button class="btn btn-primary" style="width: 100%; justify-content: center;" onclick="document.getElementById('contrib-modal')?.remove()">
          📤 ${t('modal.contrib.submit')}
        </button>
      </div>
    </div>
  `;
  const div = document.createElement('div');
  div.innerHTML = html;
  document.body.appendChild(div.firstElementChild);

  document.getElementById('contrib-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'contrib-modal') e.target.remove();
  });
}

export function renderRuangAhli(container) {
  const filtered = activeFilter === 'all'
    ? sampleContributions
    : sampleContributions.filter(c => c.kategori === activeFilter);

  container.innerHTML = `
    <div class="page-header">
      <div style="display: flex; justify-content: space-between; align-items: start; flex-wrap: wrap; gap: 12px;">
        <div>
          <h1>🎓 ${t('ruangahli.title')}</h1>
          <p>${t('ruangahli.subtitle')}</p>
        </div>
        <button class="btn btn-primary" id="add-contrib-btn">
          ${t('ruangahli.add')}
        </button>
      </div>
    </div>

    <div class="stats-grid">
      ${renderStatsCard({ icon: '👨‍🔬', label: t('ruangahli.contributors'), value: '24', trend: '+6 bulan ini', trendDirection: 'up', colorClass: 'teal' })}
      ${renderStatsCard({ icon: '📄', label: t('ruangahli.thismonth'), value: '8', trend: '+3 dari bulan lalu', trendDirection: 'up', colorClass: 'blue' })}
      ${renderStatsCard({ icon: '🏘️', label: t('ruangahli.mostnagari'), value: 'Sungai Tarab', colorClass: 'purple' })}
    </div>

    <div class="filter-bar" id="filter-bar">
      ${categories.map(cat => {
    const label = cat === 'all' ? t('ruangahli.filter.all') : t(`ruangahli.filter.${cat.toLowerCase()}`);
    return `<button class="filter-chip ${activeFilter === cat ? 'active' : ''}" data-filter="${cat}">${label}</button>`;
  }).join('')}
    </div>

    <div id="contributions-list">
      ${filtered.map(renderContribution).join('')}
    </div>
  `;

  // Filter handler
  container.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      activeFilter = chip.dataset.filter;
      renderRuangAhli(container);
    });
  });

  // Add contribution button
  document.getElementById('add-contrib-btn')?.addEventListener('click', showContribModal);
}
