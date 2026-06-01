const bcrypt = require('bcryptjs');
const pool = require('./config/db');

async function seed() {
  const hashed = await bcrypt.hash('123456', 10);
  await pool.query(
    'INSERT INTO users(full_name, email, password, role) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE role = VALUES(role)',
    ['Quản trị viên', 'admin@gmail.com', hashed, 'admin']
  );
  console.log('Đã tạo/cập nhật tài khoản admin: admin@gmail.com / 123456');
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
