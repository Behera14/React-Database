const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // leave blank since yours is blank
  database: 'gryphon_db'
});

db.connect(err => {
  if (err) {
    console.log('❌ Database connection failed:', err);
  } else {
    console.log('✅ Connected to MySQL Database');
  }
});

// Routes
app.get('/', (req, res) => res.send('Backend is working 🌸'));

app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
});

app.get('/products', (req, res) => {
  db.query('SELECT * FROM products', (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
});

app.get('/orders', (req, res) => {
  db.query(
    `SELECT orders.id, users.name, products.product_name, orders.quantity
     FROM orders
     JOIN users ON orders.user_id = users.id
     JOIN products ON orders.product_id = products.id`,
    (err, data) => {
      if (err) return res.status(500).json(err);
      res.json(data);
    }
  );
});

app.listen(5000, () => console.log('🚀 Server running on http://localhost:5000'));
