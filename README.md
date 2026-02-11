# Resto Manage (Laravel 12 + Inertia React)

Aplikasi sederhana untuk manajemen restoran:

- **Meja**: lihat status meja (Available / Occupied)
- **Orders**: pelayan buka order di meja kosong, tambah item, close order, lihat receipt
- **Menu (Foods)**: CRUD master makanan/minuman
- **Role**: akses fitur dibatasi berdasarkan role (**pelayan**, **kasir**)

Tech stack:

- Laravel 12
- Inertia.js + React
- Tailwind CSS
- Spatie Laravel Permission (role & permission)

---

## Akun Seeder (Login)

Setelah menjalankan `migrate --seed`, kamu bisa login pakai:

- **Pelayan**
    - Email: `pelayan@test.com`
    - Password: `password`

- **Kasir**
    - Email: `kasir@test.com`
    - Password: `password`
---

## Requirement

Pastikan environment kamu sudah siap:

- PHP 8.2+
- Composer
- Node.js (disarankan LTS)
- MySQL / MariaDB (atau DB lain sesuai `.env`)
- Git

---

## Cara Install & Menjalankan (Fresh Clone)

### 1) Clone repo

```bash
git clone <URL_REPO_KAMU>
cd resto-manage

### 2) Install dependency backend
composer install

3) Copy env dan generate APP_KEY
cp .env.example .env
php artisan key:generate

4) Setting database di .env
Edit .env bagian DB:

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=resto
DB_USERNAME=root
DB_PASSWORD=
Lalu pastikan database resto sudah dibuat di MySQL.

5) Install dependency frontend
npm install

6) Migrasi + Seeder (wajib)
Ini akan membuat table + data awal (roles, user pelayan/kasir, meja, dll).

php artisan migrate --seed
Kalau kamu ingin reset total database:

php artisan migrate:fresh --seed
7) Jalankan server (2 terminal)
Terminal A (Vite / Frontend):

npm run dev
Terminal B (Laravel):

php artisan serve
Akses aplikasi:

Laravel: http://127.0.0.1:8000

Catatan Penting
Route & Hak Akses (Role)
Guest (tanpa login): hanya bisa melihat daftar meja & statusnya

Pelayan:

Open order dari meja available

Tambah item ke order yang open

CRUD master makanan (foods)

Kasir:

Bisa lihat order & receipt

Close order (selesaikan pesanan)

Implementasi role memakai Spatie Laravel Permission.

```
