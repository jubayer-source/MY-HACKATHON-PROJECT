const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { createPrescription } = require('../controllers/prescriptionController');

// POST /api/prescriptions -> নতুন প্রেসক্রিপশন তৈরি (ছবিসহ)
router.post('/', upload, createPrescription);

module.exports = router;
