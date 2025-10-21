const mysql = require('mysql2');

const db = mysql.createConnection({
  host: '127.0.0.1',        // Use IPv4 to avoid IPv6 issues
  user: 'root',             // Your MySQL username
  password: 'Paddy312001!', // Replace with the password you set
  database: 'uniswap'       // The DB you created earlier
});

db.connect(err => {
  if (err) {
    console.error('DB connection failed:', err.message);
    return;
  }
  console.log('MySQL connected');
});

module.exports = db;