import express from 'express';
import fs from 'fs';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(process.cwd(), 'data.json');

app.use(express.json());

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({ profile: null, receipts: null }), 'utf-8');
}

const readData = () => JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
const writeData = (data) => fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running!' });
});

// Profile endpoints
app.get('/api/profile', (req, res) => {
  const data = readData();
  res.json(data.profile || {});
});

app.post('/api/profile', (req, res) => {
  const data = readData();
  data.profile = req.body;
  writeData(data);
  res.json({ success: true });
});

// Receipts endpoints
app.get('/api/receipts', (req, res) => {
  const data = readData();
  res.json(data.receipts || []);
});

app.post('/api/receipts', (req, res) => {
  const data = readData();
  data.receipts = req.body;
  writeData(data);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
