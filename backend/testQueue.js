const PriorityHospitalQueue = require('./utils/PriorityHospitalQueue');

const queue = new PriorityHospitalQueue();

console.log("--- Testing Traze AI Heap Logic ---");

queue.addPatient(101, 5, "John Doe");
queue.addPatient(102, 9, "Jane Smith"); 
queue.addPatient(103, 7, "Alice Brown");

console.log("Test 1 (Highest Urgency):", queue.getNextPatient().name === "Jane Smith" ? "✅ PASS" : "❌ FAIL");

queue.addPatient(105, 8, "Charlie");
queue.addPatient(104, 8, "Bob");

const next = queue.getNextPatient();
console.log("Current Top (Jane):", queue.getNextPatient().name);

const emptyQueue = new PriorityHospitalQueue();
console.log("Test 3 (Empty Queue):", emptyQueue.isEmpty() ? "✅ PASS" : "❌ FAIL");