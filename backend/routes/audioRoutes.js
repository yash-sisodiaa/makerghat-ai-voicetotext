const express = require('express');
const router = express.Router();
const multer = require('multer');
const { uploadAudio, getSessions } = require('../controllers/audioController');
const fs = require('fs');

if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Set limit to 100MB (100 * 1024 * 1024 bytes)
const upload = multer({ 
  dest: 'uploads/',
  limits: { fileSize: 100 * 1024 * 1024 } 
});

router.post('/upload', upload.single('audio'), uploadAudio);
router.get('/sessions', getSessions);

module.exports = router;
