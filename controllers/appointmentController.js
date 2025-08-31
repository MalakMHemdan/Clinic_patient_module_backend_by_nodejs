const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

// Book an appointment
exports.bookAppointment = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.body.doctorId);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }
    
    if (!doctor.available) {
      return res.status(400).json({ message: 'Doctor is not available' });
    }
    
    // Get the last token number for this doctor today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const lastAppointment = await Appointment.findOne({
      doctorId: req.body.doctorId,
      appointmentDate: { $gte: today }
    }).sort({ tokenNumber: -1 });
    
    const tokenNumber = lastAppointment ? lastAppointment.tokenNumber + 1 : 1;
    
    const appointment = new Appointment({
      doctorId: req.body.doctorId,
      patientName: req.body.patientName,
      patientPhone: req.body.patientPhone,
      patientEmail: req.body.patientEmail,
      tokenNumber: tokenNumber
    });
    
    const newAppointment = await appointment.save();
    res.status(201).json(newAppointment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all appointments (for admin use)
exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().populate('doctorId');
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete an appointment
exports.deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    
    if (!appointment) {
      return res.status(404).json({ 
        success: false,
        message: 'Appointment not found' 
      });
    }
    
    res.json({ 
      success: true,
      message: 'Appointment deleted successfully',
      deletedAppointment: appointment
    });
    
  } catch (err) {
    res.status(500).json({ 
      success: false,
      message: err.message 
    });
  }
};