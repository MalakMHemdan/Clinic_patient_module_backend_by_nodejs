const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  patientName: {
    type: String,
    required: true
  },
  patientPhone: {
    type: String,
    required: true
  },
  patientEmail: {
    type: String,
    required: true
  },
  appointmentDate: {
    type: Date,
    required: true,
    default: Date.now
  },
  tokenNumber: {
    type: Number,
    required: true
  },
}, { timestamps: true });

module.exports = mongoose.model('Appointment', AppointmentSchema);