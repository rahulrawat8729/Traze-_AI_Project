require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const PriorityHospitalQueue = require('./utils/PriorityHospitalQueue');
const Patient = require('./models/Patient');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const hospitalQueue = new PriorityHospitalQueue();

mongoose.connect(process.env.MONGO_URI, { family: 4 })
  .then(async () => {
    console.log("✅ Local MongoDB Connected");
    const patients = await Patient.find({});
    patients.forEach(p => hospitalQueue.addPatient(p.patient_id, p.urgency_score, p.name));
    console.log(`📥 Loaded ${patients.length} patients into Heap.`);
  })
  .catch(err => console.error("❌ MongoDB Error:", err.message));

app.post('/api/patients', async (req, res) => {
  try {
    const { id, urgency, name } = req.body;
    const newPatient = new Patient({ patient_id: id, name, urgency_score: urgency });
    await newPatient.save();
    hospitalQueue.addPatient(id, urgency, name);
    res.status(201).json({ message: "Admitted", next: hospitalQueue.getNextPatient() });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/patients/next', (req, res) => {
  const next = hospitalQueue.getNextPatient();
  next ? res.json(next) : res.status(404).json({ message: "Empty" });
});

app.delete('/api/patients/treat', async (req, res) => {
  const treated = hospitalQueue.removeNext();
  if (!treated) return res.status(404).json({ message: "No patients" });

  await Patient.findOneAndDelete({ patient_id: treated.id || treated.patient_id });
  res.json({ message: "Patient treated", next: hospitalQueue.getNextPatient() });
});

app.listen(PORT, () => console.log(`Server on port ${PORT}`));