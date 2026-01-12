-- =====================================================
-- ADMIN USER SETUP FOR PORTFOLIO CMS
-- =====================================================
-- 
-- PENTING: Supabase Auth users TIDAK bisa dibuat via SQL!
-- User harus dibuat melalui Supabase Dashboard atau Auth API.
--
-- CARA MEMBUAT ADMIN USER:
-- =====================================================

-- OPSI 1: Via Supabase Dashboard (RECOMMENDED)
-- ---------------------------------------------
-- 1. Buka Supabase Dashboard > Authentication > Users
-- 2. Klik "Add user" > "Create new user"
-- 3. Masukkan:
--    - Email: admin@yourdomain.com (ganti dengan email Anda)
--    - Password: (minimal 6 karakter)
--    - Auto Confirm User: ✅ CENTANG INI!
-- 4. Klik "Create user"
-- 5. User admin siap digunakan untuk login di /login-admin

-- OPSI 2: Via Supabase SQL Editor (Advanced)
-- ---------------------------------------------
-- Jalankan query berikut di SQL Editor:

-- Cek apakah ada user terdaftar
SELECT id, email, created_at FROM auth.users;

-- OPSI 3: Via Frontend Signup (Jika diaktifkan)
-- ---------------------------------------------
-- Jika Anda mengaktifkan signup di Supabase Auth settings,
-- Anda bisa signup langsung dari aplikasi.
-- Tapi untuk CMS private, disarankan disable public signup.

-- =====================================================
-- SECURITY NOTES
-- =====================================================
-- 1. JANGAN commit credentials ke repository
-- 2. Gunakan email yang valid untuk recovery
-- 3. Gunakan password yang kuat (min 12 karakter)
-- 4. Aktifkan 2FA di Supabase Dashboard jika tersedia

-- =====================================================
-- VERIFY SETUP
-- =====================================================
-- Setelah membuat admin, test dengan:
-- 1. Buka http://localhost:5173/login-admin
-- 2. Login dengan email/password yang dibuat
-- 3. Jika berhasil, Anda akan redirect ke /admin/dashboard
