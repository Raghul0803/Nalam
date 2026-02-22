const express = require('express');
const cors = require('cors');

const db = require('./db'); // 👈 import DB only

const app = express();
app.use(cors());
app.use(express.json());

// ===== GET all customers =====
app.get('/api/customers', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM customer').all();
    res.json(rows);
  } catch (err) {
    console.error('GET customers error:', err);
    res.status(500).json({ error: 'Failed to fetch customers' });
  }
});

// ===== ADD customer =====
app.post('/api/customers', (req, res) => {
  try {
    const { name, phno, address, line } = req.body;

    if (!name || !phno || !address || !line) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    const stmt = db.prepare(`
      INSERT INTO customer (name, mobile_no, address, line)
      VALUES (?, ?, ?, ?)
    `);

    const result = stmt.run(name, phno, address, line);

    res.json({
      customer: {
        id: result.lastInsertRowid,
        name,
        phno,
        address,
        line
      }
    });
  } catch (err) {
    console.error('ADD customer error:', err);
    res.status(500).json({ error: 'Failed to add customer' });
  }
});

// ===== DELETE customer =====
app.delete('/api/customers/:id', (req, res) => {
  try {
    const id = Number(req.params.id);

    const result = db
      .prepare('DELETE FROM customer WHERE id = ?')
      .run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json({ success: true });
  } catch (err) {
    console.error('DELETE customer error:', err);
    res.status(500).json({ error: 'Failed to delete customer' });
  }
});

// GET /api/daily_logs/month?month=YYYY-MM
app.get('/api/daily_logs/month', (req, res) => {
  try {
    const { month } = req.query; // e.g. 2026-01
    if (!month) {
      return res.status(400).json({ error: 'month is required' });
    }

    const rows = db.prepare(`
      SELECT customer_id, date, liters
      FROM daily_logs
      WHERE date LIKE ?
    `).all(`${month}%`);

    res.json(rows);
  } catch (err) {
    console.error('GET daily logs error:', err);
    res.status(500).json({ error: 'Failed to fetch daily logs' });
  }
});


// ===== Server start =====
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
