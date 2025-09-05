const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient', // Patient মডেলের সাথে রিলেশন
    required: true,
  },
  pharmacistName: {
    type: String,
    required: true,
  },
  details: { // প্রাথমিক সমস্যা বা নোট
    type: String,
    required: true,
  },
  scanUrl: { // স্ক্যান করা প্রেসক্রিপশনের ছবির URL
    type: String,
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Prescription', prescriptionSchema);