const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const audioRoutes = require('./routes/audioRoutes');
const connectDB = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/audio', audioRoutes);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
