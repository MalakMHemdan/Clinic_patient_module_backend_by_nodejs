const mongoose = require('mongoose');

const DoctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  clinic: {
    type: String,
    required: true,
    enum: ['Dental', 'Dermatology', 'Neurology', 'Orthopedics', 'Gynecology', 'Urology', 'Ophthalmology', 'ENT', 'General']
  },
  available: {
    type: Boolean,
    default: true
  },
  timeSlots: {
    type: [String],
    required: true
  },
  price: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model('Doctor', DoctorSchema);