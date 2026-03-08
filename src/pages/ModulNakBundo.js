// ============================================================
// ModulNakBundo.js — Modul NAK BUNDO
// ============================================================
import { t, getLang } from '../utils/i18n.js';

const modules = [
    {
        num: 1,
        key: 'm1',
        duration: 25,
        progress: 75,
        steps: [
            { id: { title: 'Kenali perubahan warna air sungai', desc: 'Air sungai berubah menjadi coklat pekat menandakan gerusan tanah dari hulu.' }, en: { title: 'Recognize river water color changes', desc: 'River water turning dark brown indicates soil erosion from upstream.' } },
            { id: { title: 'Perhatikan suara gemuruh dari hulu', desc: 'Suara gemuruh yang tidak biasa bisa menandakan datangnya gelombang banjir.' }, en: { title: 'Listen for upstream rumbling', desc: 'Unusual rumbling sounds may indicate an incoming flood wave.' } },
            { id: { title: 'Pantau curah hujan di hulu', desc: 'Hujan deras selama 2+ jam di area hulu meningkatkan risiko banjir bandang.' }, en: { title: 'Monitor upstream rainfall', desc: 'Heavy rain for 2+ hours in the upstream area increases flash flood risk.' } },
        ],
        quiz: { id: 'Apa tanda pertama yang harus diperhatikan?', en: 'What is the first sign to watch for?' }
    },
    {
        num: 2,
        key: 'm2',
        duration: 15,
        progress: 50,
        steps: [
            { id: { title: 'Buka WhatsApp SIGAB', desc: 'Kirim pesan ke nomor hotline: +62 812-SIGAB-01' }, en: { title: 'Open SIGAB WhatsApp', desc: 'Send message to hotline number: +62 812-SIGAB-01' } },
            { id: { title: 'Kirim format laporan standar', desc: 'Format: [KATEGORI] [LOKASI] [DESKRIPSI] — contoh: WASPADA Sungai Tarab Air naik 50cm' }, en: { title: 'Send standard report format', desc: 'Format: [CATEGORY] [LOCATION] [DESCRIPTION] — example: WATCH Sungai Tarab Water up 50cm' } },
            { id: { title: 'Lampirkan lokasi GPS', desc: 'Gunakan fitur "Share Location" WhatsApp untuk melampirkan koordinat GPS Anda.' }, en: { title: 'Attach GPS location', desc: 'Use WhatsApp\'s "Share Location" feature to attach your GPS coordinates.' } },
        ],
        quiz: { id: 'Bagaimana cara melampirkan lokasi?', en: 'How do you attach your location?' }
    },
    {
        num: 3,
        key: 'm3',
        duration: 30,
        progress: 25,
        steps: [
            { id: { title: 'Aktifkan sirene peringatan', desc: 'Bunyikan sirene manual atau kentongan sebagai tanda evakuasi.' }, en: { title: 'Activate warning siren', desc: 'Sound the manual siren or traditional kentongan as evacuation signal.' } },
            { id: { title: 'Arahkan ke titik kumpul', desc: 'Pandu warga ke titik evakuasi yang sudah ditentukan di dataran tinggi.' }, en: { title: 'Direct to assembly points', desc: 'Guide residents to designated evacuation points on higher ground.' } },
            { id: { title: 'Lakukan pengecekan warga', desc: 'Pastikan semua warga terdata dan tidak ada yang tertinggal, prioritaskan lansia dan anak-anak.' }, en: { title: 'Conduct headcount', desc: 'Ensure all residents are accounted for, prioritize elderly and children.' } },
        ],
        quiz: { id: 'Siapa yang harus diprioritaskan saat evakuasi?', en: 'Who should be prioritized during evacuation?' }
    },
    {
        num: 4,
        key: 'm4',
        duration: 35,
        progress: 10,
        steps: [
            { id: { title: 'Asesmen kerusakan awal', desc: 'Dokumentasikan kerusakan dengan foto dan koordinat GPS untuk laporan ke BPBD.' }, en: { title: 'Initial damage assessment', desc: 'Document damage with photos and GPS coordinates for BPBD reporting.' } },
            { id: { title: 'Koordinasi bantuan darurat', desc: 'Hubungi pos komando BPBD dan koordinasikan distribusi bantuan logistik.' }, en: { title: 'Coordinate emergency relief', desc: 'Contact BPBD command post and coordinate logistics aid distribution.' } },
            { id: { title: 'Rehabilitasi infrastruktur', desc: 'Identifikasi infrastruktur kritis (jembatan, jalan, sumber air) yang perlu diperbaiki segera.' }, en: { title: 'Infrastructure rehabilitation', desc: 'Identify critical infrastructure (bridges, roads, water sources) needing immediate repair.' } },
        ],
        quiz: { id: 'Apa langkah pertama setelah banjir surut?', en: 'What is the first step after floodwater recedes?' }
    },
];

let expandedModule = null;

function renderModuleCard(mod) {
    const lang = getLang();
    const isExpanded = expandedModule === mod.num;
    const title = t(`modul.${mod.key}.title`);
    const desc = t(`modul.${mod.key}.desc`);

    const stepsHtml = mod.steps.map((step, i) => {
        const s = step[lang] || step.id;
        return `
      <div class="module-step">
        <div class="module-step-number">${i + 1}</div>
        <div>
          <div style="font-weight: 600; font-size: 0.85rem; color: var(--text-primary);">${s.title}</div>
          <div style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 2px;">${s.desc}</div>
        </div>
      </div>
    `;
    }).join('');

    const quizText = mod.quiz[lang] || mod.quiz.id;

    return `
    <div class="module-card" data-module="${mod.num}">
      <div style="display: flex; justify-content: space-between; align-items: start;">
        <div class="module-number">${mod.num}</div>
        <div style="display: flex; gap: 6px;">
          <span class="tag tag-info">📴 ${t('modul.offline')}</span>
          <span class="tag" style="background: rgba(148, 163, 184, 0.15); color: var(--text-secondary);">⏱️ ${mod.duration} ${t('modul.duration')}</span>
        </div>
      </div>
      <h3 style="margin: 12px 0 6px; font-size: 1rem;">${title}</h3>
      <p style="font-size: 0.83rem; margin-bottom: 14px;">${desc}</p>
      <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted); margin-bottom: 6px;">
        <span>${t('modul.progress')}</span>
        <span>${mod.progress}%</span>
      </div>
      <div class="progress-bar" style="margin-bottom: 14px;">
        <div class="progress-fill" style="width: ${mod.progress}%"></div>
      </div>

      <div class="module-content ${isExpanded ? 'expanded' : ''}">
        <div class="section-title" style="margin-bottom: 8px;">${t('modul.step')}</div>
        ${stepsHtml}
        <div style="margin-top: 16px; padding: 14px; background: var(--bg-input); border-radius: var(--radius-sm);">
          <div class="section-title" style="margin-bottom: 6px;">📝 ${t('modul.quiz')}</div>
          <p style="font-size: 0.85rem; color: var(--text-primary); font-weight: 500;">${quizText}</p>
        </div>
      </div>

      <button class="btn ${isExpanded ? 'btn-secondary' : 'btn-primary'} btn-sm" style="width: 100%; justify-content: center; margin-top: 12px;" data-toggle-module="${mod.num}">
        ${isExpanded ? '▲ Tutup' : `▼ ${t('modul.start')}`}
      </button>
    </div>
  `;
}

export function renderModulNakBundo(container) {
    container.innerHTML = `
    <div class="page-header">
      <h1>📚 ${t('modul.title')}</h1>
      <p>${t('modul.subtitle')}</p>
    </div>

    <div class="module-grid">
      ${modules.map(renderModuleCard).join('')}
    </div>
  `;

    // Toggle handlers
    container.querySelectorAll('[data-toggle-module]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const num = parseInt(btn.dataset.toggleModule);
            expandedModule = expandedModule === num ? null : num;
            renderModulNakBundo(container);
        });
    });
}
