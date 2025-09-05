const Prescription = require('../models/Prescription');
const Patient = require('../models/Patient');

// নতুন প্রেসক্রিপশন তৈরি করা
exports.createPrescription = async (req, res) => {
  try {
    const { patientId, pharmacistName, details } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'Prescription scan is required.' });
    }

    const patient = await Patient.findById(patientId);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found.' });
    }

    const scanUrl = `/uploads/${req.file.filename}`;

    const newPrescription = new Prescription({
      patient: patientId,
      pharmacistName,
      details,
      scanUrl,
    });

    await newPrescription.save();
    res.status(201).json({ message: 'Prescription created successfully!', prescription: newPrescription });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
};