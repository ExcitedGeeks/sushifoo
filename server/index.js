const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'data.json');

function readData() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// GET all restaurants
app.get('/api/restaurants', (req, res) => {
  res.json(readData());
});

// GET one restaurant by placeId
app.get('/api/restaurants/:placeId', (req, res) => {
  const data = readData();
  const restaurant = data.find(r => r.placeId === req.params.placeId);
  if (!restaurant) return res.status(404).json({ error: 'Not found' });
  res.json(restaurant);
});

// PUT upsert a restaurant
app.put('/api/restaurants/:placeId', (req, res) => {
  const data = readData();
  const index = data.findIndex(r => r.placeId === req.params.placeId);
  const restaurant = { ...req.body, placeId: req.params.placeId };

  if (index >= 0) {
    data[index] = restaurant;
  } else {
    data.push(restaurant);
  }

  writeData(data);
  res.json(restaurant);
});

// DELETE a restaurant
app.delete('/api/restaurants/:placeId', (req, res) => {
  const data = readData();
  const filtered = data.filter(r => r.placeId !== req.params.placeId);
  writeData(filtered);
  res.status(204).end();
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`SushiFoo API running on port ${PORT}`);
});
