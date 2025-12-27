const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
  patient_id: {
    type: Number,
    required: [true, "Patient ID is required"],
    unique: true // Prevents duplicate IDs in the database
  },
  name: {
    type: String,
    required: [true, "Patient name is required"],
    trim: true
  },
  urgency_score: {
    type: Number,
    required: [true, "Urgency score is required"],
    min: [1, "Urgency must be at least 1"],
    max: [10, "Urgency cannot exceed 10"]
  },
  entry_time: {
    type: Date,
    default: Date.now // Automatically tracks when they were added
  }
});

// Create and export the model
module.exports = mongoose.model('Patient', PatientSchema);