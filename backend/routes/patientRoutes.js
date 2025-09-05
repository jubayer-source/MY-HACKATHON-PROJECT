const express = require('express');
const router = express.Router();
const { createPatient, getPatientById } = require('../controllers/patientController');

// POST /api/patients -> নতুন রোগী তৈরি
router.post('/', createPatient);

// GET /api/patients/:patientId -> রোগী খোঁজা
router.get('/:patientId', getPatientById);

module.exports = router;