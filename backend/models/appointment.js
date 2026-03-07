const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema({
  patientName: String,
  patientAge: Number,
  doctorName: String,
  department: String,
  time: String,
  date: String
});

module.exports = mongoose.model("Appointment", AppointmentSchema);
