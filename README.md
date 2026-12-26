# FRAME — Online Photobooth (GitHub Pages)

Website photobooth statis berbasis HTML, CSS, dan JavaScript. Tidak menggunakan PHP, MySQL, atau XAMPP.

## Fitur yang sudah berfungsi
- Desain responsif untuk desktop dan mobile.
- Akses kamera melalui browser (tanpa audio).
- Pilihan kamera depan/belakang jika perangkat mendukung.
- Mirror kamera.
- Timer 3, 5, 10 detik atau tanpa timer.
- Pilihan lima latar studio untuk komposisi hasil foto.
- Filter original, warm, monochrome, dan soft.
- Layout satu foto atau photostrip dua panel.
- Tambah tulisan pada hasil.
- Unduh hasil sebagai PNG.
- Pemrosesan foto di browser; tidak ada upload foto ke server.

## Batasan penting
- Mode Berdua/Grup saat ini hanya simulasi antarmuka dan kode room demo. Ini **belum** menghubungkan kamera dua perangkat.
- GitHub Pages hanya meng-host file statis. Koneksi real-time lintas perangkat membutuhkan layanan signaling terpisah (misalnya Supabase Realtime) dan WebRTC dengan STUN/TURN.
- Penghapusan latar otomatis belum diimplementasikan. Pilihan latar saat ini dipakai sebagai latar komposisi hasil, bukan memotong tubuh dari latar kamera.
- Foto tidak tersimpan permanen di website. Unduh PNG untuk menyimpannya di perangkat.
- Kamera membutuhkan HTTPS atau localhost.

## Menjalankan secara lokal
1. Ekstrak ZIP.
2. Buka folder `photobooth-github`.
3. Jalankan server lokal sederhana, misalnya dengan ekstensi Live Server di VS Code.
4. Buka alamat localhost yang diberikan Live Server.
5. Izinkan akses kamera.

Kamu juga dapat membuka `index.html` langsung untuk melihat desain, tetapi akses kamera mungkin diblokir oleh browser jika bukan localhost/HTTPS.

## Hosting gratis dengan GitHub Pages
1. Buat repository baru di GitHub, misalnya `frame-photobooth`.
2. Upload seluruh isi folder ini ke root repository (pastikan `index.html` berada di root).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses deployment selesai. GitHub akan memberikan URL Pages.
7. Buka URL tersebut melalui HTTPS dan izinkan kamera.

## Struktur
- `index.html` — struktur halaman.
- `style.css` — desain dan responsivitas.
- `app.js` — kamera, timer, pengolahan canvas, filter, dan unduh foto.

## Privasi
Video kamera diproses di browser dan tidak dikirim ke server. Hentikan kamera setelah selesai menggunakan tombol **Matikan kamera**.
