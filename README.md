# Reslab Web Application

Aplikasi web berbasis Next.js untuk sistem manajemen laboratorium praktikum (Reslab).

## 📝 Ringkasan Proyek
Reslab adalah platform yang dibangun untuk mengelola praktikum, registrasi, dan laporan mahasiswa. Aplikasi ini menggunakan Next.js (App Router) dengan TypeScript, TailwindCSS, dan Prisma ORM untuk backend MySQL.

## 🎯 Fitur Utama
- Autentikasi pengguna (login/registrasi)
- Pendaftaran praktikum dan manajemen data mahasiswa
- Dashboard admin untuk mengelola praktikum dan anggota
- Laporan dan dokumentasi kegiatan praktikum
- Penggunaan komponen bootstrap kustom dan SCSS

## 🛠️ Teknologi & Dependensi
- **Next.js 14+** (App Router)
- **TypeScript**
- **Tailwind CSS** dan SCSS kustom
- **Prisma ORM** dengan database **MySQL**
- Beberapa librari pihak ketiga seperti `apexcharts`, `jquery`, `perfect-scrollbar`, dll.

## 📁 Struktur Folder Utama
```
app/           # Direktori utama Next.js (pages, api, components)
libs/          # Plugin/skrip vendor (jQuery, Popper, dsb.)
public/        # Aset statis (CSS, gambar, font)
scss/          # SCSS sumber untuk styling kustom
src/           # Kode sumber TypeScript tambahan
prisma/        # Skema Prisma & migrasi database
```

## 🚀 Persiapan & Instalasi
1. **Clone repositori**
   ```bash
   git clone <repository-url>
   cd reslab
   ```
2. **Instal dependensi**
   ```bash
   npm install
   # or yarn install / pnpm install
   ```
3. **Siapkan file lingkungan**
   Salin `.env.example` ke `.env` kemudian atur variabel berikut:
   ```env
   DATABASE_URL="mysql://user:password@localhost:3306/reslab"
   NEXT_PUBLIC_API_BASE_URL="http://localhost:3000/api"
   NEXTAUTH_SECRET="random-secret"
   ```
4. **Migrasi database**
   ```bash
   npx prisma migrate dev --name init
   ```
   Pastikan MySQL berjalan dan dapat diakses.

## 💻 Pengembangan
Untuk menjalankan server development:
```bash
npm run dev
```
Aplikasi akan tersedia di `http://localhost:3000`.

Terapkan linting/formatting dengan:
```bash
npm run lint
npm run format
```

## 📦 Build & Deploy
Build untuk produksi:
```bash
npm run build
npm run start
```
Aplikasi ini bisa dideploy ke Vercel, Netlify, atau server Node.js lainnya.

## 📘 Database & Prisma
- Skema terletak di `prisma/schema.prisma`.
- Gunakan `npx prisma studio` untuk melihat data pada lingkungan development.
- Setiap perubahan skema harus diikuti dengan `prisma migrate`.

## 🧩 Kustomisasi & Kontribusi
Semua komponen UI berada di `app/components` dan `src/lib`.
Modifikasi global styles di `scss/`.

Jika Anda ingin berkontribusi:
1. Buat branch baru dari `main`.
2. Buat perubahan dan commit dengan pesan deskriptif.
3. Ajukan pull request.

## 📛 Developer
- **Fadhillah Rahmad Kurnia**

## 📄 Lisensi
Distribusi proyek ini mengikuti lisensi MIT (sesuaikan jika perlu).

---
> _Selamat mengembangkan dan semoga aplikasi Reslab bermanfaat!_