const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['medical_admin', 'varsity_admin', 'doctor', 'pharmacist'], // You can add 'staff' or 'nurse' if needed
    required: true
  }
});

module.exports = mongoose.model('User', userSchema);