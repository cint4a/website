// ============================================================
// mockData.js — Mock data untuk simulasi laporan warga dan wilayah
// ============================================================

export const mockReports = [
    {
        id: 'r1',
        nama_lokasi: 'Hulu Sungai',
        lat: -0.92,
        lng: 100.36,
        status: 'material_banjir',
        description: 'Terlihat banyak batang kayu hanyut dari hulu.',
        waktu: '10 menit yang lalu'
    },
    {
        id: 'r2',
        nama_lokasi: 'Jembatan Gantung',
        lat: -0.94,
        lng: 100.35,
        status: 'air_meluap',
        description: 'Air hampir melewati jembatan.',
        waktu: '15 menit yang lalu'
    },
    {
        id: 'r3',
        nama_lokasi: 'Desa Hilir',
        lat: -0.95,
        lng: 100.33,
        status: 'darurat',
        description: 'Banjir sudah masuk ke beberapa rumah pinggir sungai. Butuh evakuasi.',
        waktu: '2 menit yang lalu'
    }
];

export const mockAssistance = [
    {
        id: 'a1',
        nama_bantuan: 'Logistik Darurat (Tenda)',
        lat: -0.95,
        lng: 100.34,
        status: 'empty', // empty (Abu-abu), in_progress (Biru), resolved (Hijau)
        deskripsi: 'Belum ada bantuan'
    },
    {
        id: 'a2',
        nama_bantuan: 'Sembako & Obat',
        lat: -0.945,
        lng: 100.36,
        status: 'in_progress',
        deskripsi: 'Bantuan sedang dalam perjalanan'
    },
    {
        id: 'a3',
        nama_bantuan: 'Air Bersih',
        lat: -0.93,
        lng: 100.37,
        status: 'resolved',
        deskripsi: 'Bantuan telah disalurkan'
    }
];

export function getStatusSymbol(status) {
    if (status === 'waspada') return '⚠️';
    if (status === 'air_meluap') return '🌊';
    if (status === 'material_banjir') return '🪵';
    if (status === 'darurat') return '🚨';
    return '📌';
}

export function getAssistancePinColor(status) {
    if (status === 'empty') return '#94a3b8'; // Abu-abu
    if (status === 'in_progress') return '#3b82f6'; // Biru 
    if (status === 'resolved') return '#10b981'; // Hijau
    return '#94a3b8';
}
