# 🌍 SIGAB — Sistem Antisipasi Banjir Bandang Berbasis Komunitas

Platform digital dua arah untuk antisipasi dan respons banjir bandang di nagari-nagari Indonesia.

---

## 🚀 Cara Deploy Cepat (Vercel)

Ini adalah cara paling cepat untuk membuat web ini online:

### Opsi A: Drag & Drop (Paling Cepat)
1. Buka [vercel.com/new](https://vercel.com/new).
2. Temukan area **"Upload your Project"**.
3. Drag & Drop folder `sigab` ini ke area tersebut.
4. Klik **Deploy**. Selesai!

### Opsi B: Menggunakan GitHub (Rekomendasi)
1. Inisialisasi Git di folder ini:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
2. Buat repository baru di [GitHub](https://github.com/new).
3. Push kode ini ke GitHub:
   ```bash
   git remote add origin https://github.com/USERNAME/REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```
4. Hubungkan repository GitHub tersebut di [Vercel](https://vercel.com/new).
5. Web akan otomatis terdeploy setiap kali ada perubahan kode.

---

## 🛠️ Jalankan di Lokal (Development)

Untuk melihat perubahan secara instan di komputer Anda:

### Menggunakan Python (Tanpa Install Apa-apa)
Jika Anda memiliki Python terinstal, jalankan:
```bash
python -m http.server 3000
```
Lalu buka `http://localhost:3000` di browser.

### Menggunakan NPM (Rekomendasi)
Jika Anda memiliki Node.js terinstal:
```bash
npx serve
```
Atau jika ingin menggunakan script yang sudah disediakan:
```bash
npm run dev
```

---

## 📂 Struktur Proyek
- `index.html`: Entry point aplikasi.
- `src/`: Berisi logika JavaScript (router, pages, components).
- `public/`: Berisi aset statis (data GeoJSON, dll).
- `vercel.json`: Konfigurasi untuk deployment di Vercel.
