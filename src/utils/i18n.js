// ============================================================
// i18n.js — Simple bilingual toggle (ID/EN)
// ============================================================

const translations = {
    // Navbar
    'app.title': { id: 'SIGAB', en: 'SIGAB' },
    'app.subtitle': { id: 'Sistem Antisipasi Banjir Bandang Berbasis Komunitas', en: 'Community-Based Flash Flood Anticipation System' },

    // Sidebar
    'nav.dashboard': { id: 'Dashboard', en: 'Dashboard' },
    'nav.ruangahli': { id: 'Ruang Ahli', en: 'Expert Space' },
    'nav.hotline': { id: 'Hotline', en: 'Hotline' },
    'nav.modul': { id: 'Modul NAK BUNDO', en: 'NAK BUNDO Modules' },
    'nav.bantuan': { id: 'Bantuan', en: 'Aid & Relief' },

    // Dashboard
    'dashboard.title': { id: 'Peta Kerentanan Nasional', en: 'National Vulnerability Map' },
    'dashboard.subtitle': { id: 'Pantau tingkat risiko banjir bandang di seluruh nagari terdaftar', en: 'Monitor flash flood risk levels across registered nagari' },
    'dashboard.nagari_monitored': { id: 'Nagari Terpantau', en: 'Monitored Nagari' },
    'dashboard.avg_risk': { id: 'Risiko Rata-rata', en: 'Average Risk' },
    'dashboard.active_reports': { id: 'Laporan Aktif', en: 'Active Reports' },
    'dashboard.operators': { id: 'Operator WEWS', en: 'WEWS Operators' },
    'dashboard.search': { id: 'Cari nagari...', en: 'Search nagari...' },
    'dashboard.donate': { id: 'Donasi Langsung', en: 'Donate Directly' },
    'dashboard.detail': { id: 'Lihat Detail', en: 'View Details' },

    // Popup
    'popup.kabupaten': { id: 'Kabupaten', en: 'District' },
    'popup.populasi': { id: 'Populasi', en: 'Population' },
    'popup.risiko': { id: 'Tingkat Risiko', en: 'Risk Level' },
    'popup.laporan': { id: 'Laporan Aktif', en: 'Active Reports' },
    'popup.operator': { id: 'Operator', en: 'Operators' },

    // Risk levels
    'risk.tinggi': { id: 'Tinggi', en: 'High' },
    'risk.sedang': { id: 'Sedang', en: 'Medium' },
    'risk.rendah': { id: 'Rendah', en: 'Low' },

    // Ruang Ahli
    'ruangahli.title': { id: 'Ruang Ahli Open-Source', en: 'Open-Source Expert Space' },
    'ruangahli.subtitle': { id: 'Kontribusi pengetahuan dari akademisi dan praktisi untuk ketahanan nagari', en: 'Knowledge contributions from academics and practitioners for nagari resilience' },
    'ruangahli.add': { id: '+ Tambah Kontribusi', en: '+ Add Contribution' },
    'ruangahli.contributors': { id: 'Kontributor', en: 'Contributors' },
    'ruangahli.thismonth': { id: 'Kontribusi Bulan Ini', en: 'This Month' },
    'ruangahli.mostnagari': { id: 'Nagari Teraktif', en: 'Most Active Nagari' },
    'ruangahli.filter.all': { id: 'Semua', en: 'All' },
    'ruangahli.filter.hidrologi': { id: 'Hidrologi', en: 'Hydrology' },
    'ruangahli.filter.geologi': { id: 'Geologi', en: 'Geology' },
    'ruangahli.filter.sosial': { id: 'Sosial', en: 'Social' },
    'ruangahli.filter.teknologi': { id: 'Teknologi', en: 'Technology' },

    // Hotline
    'hotline.title': { id: 'Hotline Partisipatif', en: 'Participatory Hotline' },
    'hotline.subtitle': { id: 'Laporan real-time dari Bunda Nagari dan relawan via WhatsApp', en: 'Real-time reports from Bunda Nagari and volunteers via WhatsApp' },
    'hotline.today': { id: 'Laporan Hari Ini', en: 'Reports Today' },
    'hotline.response': { id: 'Rata-rata Respon', en: 'Avg Response' },
    'hotline.active_ops': { id: 'Operator Aktif', en: 'Active Operators' },
    'hotline.connect': { id: 'Hubungkan WhatsApp', en: 'Connect WhatsApp' },
    'hotline.connect_desc': { id: 'Integrasi Twilio WhatsApp Gateway — segera hadir', en: 'Twilio WhatsApp Gateway integration — coming soon' },

    // Status
    'status.siaga': { id: 'Siaga', en: 'Alert' },
    'status.waspada': { id: 'Waspada', en: 'Watch' },
    'status.awas': { id: 'Awas', en: 'Danger' },
    'status.verified': { id: 'Terverifikasi', en: 'Verified' },
    'status.escalated': { id: 'Dieskalasi', en: 'Escalated' },
    'status.realtime': { id: 'Real-time', en: 'Real-time' },

    // Modul NAK BUNDO
    'modul.title': { id: 'Modul NAK BUNDO', en: 'NAK BUNDO Modules' },
    'modul.subtitle': { id: 'Pelatihan kesiapsiagaan banjir bandang untuk Bunda Nagari', en: 'Flash flood preparedness training for Bunda Nagari' },
    'modul.m1.title': { id: 'Pengenalan Tanda Bahaya Awal', en: 'Early Warning Signs Recognition' },
    'modul.m1.desc': { id: 'Pelajari tanda-tanda alam awal yang mengindikasikan potensi banjir bandang', en: 'Learn early natural signs indicating potential flash floods' },
    'modul.m2.title': { id: 'Prosedur Pelaporan via WhatsApp', en: 'WhatsApp Reporting Procedure' },
    'modul.m2.desc': { id: 'Langkah-langkah melaporkan kondisi darurat melalui WhatsApp SIGAB', en: 'Steps to report emergency conditions via SIGAB WhatsApp' },
    'modul.m3.title': { id: 'Evakuasi Mandiri Berbasis Nagari', en: 'Community-Based Evacuation' },
    'modul.m3.desc': { id: 'Prosedur evakuasi yang dipimpin komunitas nagari secara mandiri', en: 'Nagari community-led independent evacuation procedures' },
    'modul.m4.title': { id: 'Pemulihan Pascabencana', en: 'Post-Disaster Recovery' },
    'modul.m4.desc': { id: 'Panduan pemulihan dan rehabilitasi nagari setelah bencana', en: 'Recovery and rehabilitation guide for nagari after disaster' },
    'modul.offline': { id: 'Offline-Ready', en: 'Offline-Ready' },
    'modul.duration': { id: 'menit', en: 'minutes' },
    'modul.progress': { id: 'Progres', en: 'Progress' },
    'modul.start': { id: 'Mulai Belajar', en: 'Start Learning' },

    // Module steps
    'modul.step': { id: 'Langkah', en: 'Step' },
    'modul.quiz': { id: 'Kuis Singkat', en: 'Quick Quiz' },

    // Bantuan
    'bantuan.title': { id: 'Bantuan Berbasis Koordinat', en: 'Coordinate-Based Aid' },
    'bantuan.subtitle': { id: 'Donasi transparan langsung ke nagari yang membutuhkan  — bukan viralitas', en: 'Transparent donations directly to nagari in need — not virality-driven' },
    'bantuan.collected': { id: 'Dana Terkumpul', en: 'Funds Collected' },
    'bantuan.donors': { id: 'Total Donatur', en: 'Total Donors' },
    'bantuan.nagari_helped': { id: 'Nagari Terbantu', en: 'Nagari Helped' },
    'bantuan.donate_now': { id: 'Donasi Sekarang', en: 'Donate Now' },
    'bantuan.target': { id: 'Target', en: 'Target' },
    'bantuan.collected_short': { id: 'Terkumpul', en: 'Collected' },
    'bantuan.needs': { id: 'Kebutuhan Prioritas', en: 'Priority Needs' },
    'bantuan.shelter': { id: 'Shelter', en: 'Shelter' },
    'bantuan.pangan': { id: 'Pangan', en: 'Food' },
    'bantuan.medis': { id: 'Medis', en: 'Medical' },
    'bantuan.infrastruktur': { id: 'Infrastruktur', en: 'Infrastructure' },
    'bantuan.leaderboard': { id: 'Nagari Paling Membutuhkan', en: 'Nagari Most in Need' },
    'bantuan.deficit': { id: 'Defisit', en: 'Deficit' },

    // Modal
    'modal.donate.title': { id: 'Donasi ke', en: 'Donate to' },
    'modal.donate.amount': { id: 'Jumlah Donasi (Rp)', en: 'Donation Amount (IDR)' },
    'modal.donate.name': { id: 'Nama Donatur', en: 'Donor Name' },
    'modal.donate.submit': { id: 'Kirim Donasi', en: 'Submit Donation' },
    'modal.donate.coordinate': { id: 'Koordinat Lokasi', en: 'Location Coordinates' },
    'modal.donate.thanks': { id: 'Terima kasih! Donasi Anda akan langsung tersalurkan ke nagari tujuan.', en: 'Thank you! Your donation will be channeled directly to the target nagari.' },

    // Contribution modal
    'modal.contrib.title': { id: 'Tambah Kontribusi', en: 'Add Contribution' },
    'modal.contrib.judul': { id: 'Judul Kontribusi', en: 'Contribution Title' },
    'modal.contrib.desc': { id: 'Deskripsi', en: 'Description' },
    'modal.contrib.kategori': { id: 'Kategori', en: 'Category' },
    'modal.contrib.nagari': { id: 'Nagari Terkait', en: 'Related Nagari' },
    'modal.contrib.submit': { id: 'Kirim Kontribusi', en: 'Submit Contribution' },

    // General
    'general.close': { id: 'Tutup', en: 'Close' },
    'general.loading': { id: 'Memuat...', en: 'Loading...' },
};

let currentLang = 'id';

export function t(key) {
    const entry = translations[key];
    if (!entry) return key;
    return entry[currentLang] || entry['id'] || key;
}

export function setLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    // Dispatch event so pages can re-render
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

export function getLang() {
    return currentLang;
}

export function toggleLang() {
    setLang(currentLang === 'id' ? 'en' : 'id');
}
