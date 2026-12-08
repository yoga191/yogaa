# Portofolio M. Yoga Pratama Putra

## Cara menjalankan
1. Ekstrak file ZIP.
2. Buka folder `portofolio-yoga-v3` di Visual Studio Code (File > Open Folder).
3. Klik dua kali `index.html`, atau pasang ekstensi **Live Server**, lalu klik kanan
   `index.html` > **Open with Live Server**.

## Struktur
    portofolio-yoga-v3/
    ├── index.html      isi website
    ├── css/style.css   tampilan dan animasi
    ├── js/script.js    interaksi
    └── assets/         tempat foto dan gambar proyek

## Yang perlu diganti
| Bagian | Caranya |
|---|---|
| Foto profil | Simpan sebagai `assets/foto-profil.png` (PNG tanpa latar, rasio 4:5). Opsional: `assets/foto-lensa.png` untuk tampilan di dalam lensa, dengan ukuran dan posisi yang sama |
| Keterampilan | `index.html`, bagian `D. SKILLS` |
| Proyek | `index.html`, bagian `E. PROJECTS` |
| Kontak | `index.html`, bagian `F. CONTACT` |
| Deskripsi diri | `index.html`, bagian Hero dan About |
| Warna | `css/style.css`, bagian `:root` (jika aksen diganti, ubah `--accent` dan `--accent-rgb`) |

Font dimuat dari Google Fonts. Tanpa internet, website memakai font bawaan perangkat.

Untuk tema terang: di `index.html`, ubah `data-theme="dark"` menjadi `data-theme="light"`.
