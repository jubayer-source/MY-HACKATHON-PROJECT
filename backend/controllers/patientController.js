const Patient = require('../models/Patient');

// নতুন রোগী তৈরি করা
exports.createPatient = async (req, res) => {
  try {
    const { patientId, name, age, gender } = req.body;
    const existingPatient = await Patient.findOne({ patientId });

    if (existingPatient) {
      return res.status(400).json({ message: 'Patient with this ID already exists.' });
    }

    const newPatient = new Patient({ patientId, name, age, gender });
    await newPatient.save();
    res.status(201).json(newPatient);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
};

// নির্দিষ্ট রোগী খোঁজা
exports.getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findOne({ patientId: req.params.patientId });
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.status(200).json(patient);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
};