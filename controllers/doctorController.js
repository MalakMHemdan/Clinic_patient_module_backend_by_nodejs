const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

// Get all doctors
exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Search doctors
exports.searchDoctors = async (req, res) => {
  try {
    const { name, clinic } = req.query;
    
    let query = {};
    if (name) query.name = { $regex: name, $options: 'i' };
    if (clinic) query.clinic = clinic;
    
    const doctors = await Doctor.find(query);
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create a new doctor (for admin use)
exports.createDoctor = async (req, res) => {
  const doctor = new Doctor({
    name: req.body.name,
    clinic: req.body.clinic,
    timeSlots: req.body.timeSlots,
    price: req.body.price
  });

  try {
    const newDoctor = await doctor.save();
    res.status(201).json(newDoctor);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete a doctor (admin only)
exports.deleteDoctor = async (req, res) => {
  try {
    // Check if doctor has any appointments
    const appointments = await Appointment.find({ doctorId: req.params.id });
    
    if (appointments.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete doctor with existing appointments'
      });
    }

    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    res.json({
      success: true,
      message: 'Doctor deleted successfully',
      deletedDoctor: doctor
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};