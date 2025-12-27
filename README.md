# 🏥 Traze AI - Emergency Priority System

**Traze AI** is a specialized emergency management application built with the **MERN Stack**. It uses a custom **Binary Heap** data structure to ensure that the most critical patients are prioritized for treatment with maximum efficiency.

---

## 🚀 How it Works
Unlike a standard first-come-first-served queue, Traze AI uses a **Priority Queue** logic to manage patient flow:
* **Urgency First**: Patients with higher urgency scores (1-10) move to the front of the queue automatically ($O(\log n)$).
* **ID Tie-breaker**: If two patients have the same urgency, the system uses the lower Patient ID as a tie-breaker (Min-Heap behavior for IDs).
* **Real-time Management**: New patients can be added at any time without disrupting the existing priority order.
* **Instant Access**: The system always provides the next patient to be treated in $O(1)$ time.



---

## 🛠️ Tech Stack
* **Frontend**: React.js, Tailwind CSS, Axios, Vite.
* **Backend**: Node.js, Express.js.
* **Database**: MongoDB (Local) for data persistence.
* **Logic**: Custom Binary Max-Heap implementation.

---

## ⚙️ Project Structure
```text
traze-ai/
├── backend/
│   ├── models/            # Mongoose Schema (Patient.js)
│   ├── utils/             # Core Heap Logic (PriorityHospitalQueue.js)
│   ├── server.js          # Express API & DB Connection
│   └── .env               # Configuration (Connection Strings)
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Dashboard UI & API Integration
│   │   └── index.css      # Tailwind Directives
│   └── tailwind.config.js # Styling Configuration
└── README.md              # Project Documentation

🛠️ Setup & Installation
1. Prerequisites
Node.js installed on your machine.

MongoDB Community Server installed and running locally.

2. Backend Setup
Navigate to the backend folder: cd backend
Install dependencies: npm install

Create a .env file in the backend folder and add:
MONGO_URI=mongodb://127.0.0.1:27017/traze-ai
PORT=5000

Start the server:npm run dev

3. Frontend Configuration
Navigate to the frontend directory: cd ../frontend
Install dependencies:npm install

Start the development server:npm run dev
Access the App: Open your browser to http://localhost:5173.

📋 API Endpoints
Method,Endpoint,Description
POST,/api/patients,Admits a new patient to the Heap and Database.
GET,/api/patients/next,Returns the highest priority patient from the Heap.
DELETE,/api/patients/treat,Removes the top patient and re-balances the Heap.

🖥️ Usage GuideAdmit Patients: Enter a Patient ID, Full Name, and select an Urgency level (1–10).Automated Priority: The dashboard automatically displays the most critical case in the "Next for Treatment" section.Treat Patients: Click "Mark as Treated" to remove the current patient and instantly surface the next priority case from the heap.Data Recovery: On server restart, the system automatically loads all existing patients from MongoDB back into the memory-based Heap.

🧪 Logic & OptimizationEfficiency: Inserting a patient and removing a treated patient both run in $O(\log n)$ time.Validation: Urgency scores are strictly validated (1–10) via Mongoose schemas.UI: Fully responsive design built with Tailwind CSS.