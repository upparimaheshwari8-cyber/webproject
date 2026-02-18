// ===== STUDENT DATA =====
const students = [
  { id: 1, name: "P. Thirumala", category: "BC", status: "Present" },
  { id: 2, name: "P. Gouthami Surekha", category: "BC", status: "Present" },
  { id: 3, name: "V. Soumya", category: "BC", status: "Present" },
  { id: 4, name: "Ikra begum", category: "BC", status: "Present" },
  { id: 5, name: "G. Anuradha", category: "BC", status: "Present" },
  { id: 6, name: "K. Jansi Laxmibai", category: "BC", status: "Present" },
  { id: 7, name: "P. Madhupallavi", category: "BC", status: "Present" },
  { id: 8, name: "B. Neha Sri", category: "BC", status: "Present" },
  { id: 9, name: "A. Akshitha", category: "BC", status: "Present" },
  { id: 10, name: "B. Anvitha", category: "BC", status: "Present" },
  { id: 11, name: "V. Harika", category: "BC", status: "Present" },
  { id: 12, name: "P. Bhoomika", category: "BC", status: "Present" },
  { id: 13, name: "P. Manogna", category: "BC", status: "Present" },
  { id: 14, name: "Radhika Tiwari", category: "BC", status: "Present" },
  { id: 15, name: "M. Sudharshini", category: "SC", status: "Present" },
  { id: 16, name: "M. Meghana", category: "SC", status: "Absent" },
  { id: 17, name: "K. Deepika", category: "ST", status: "Present" },
  { id: 18, name: "V. Harsha Vardhan", category: "BC", status: "Present" },
  { id: 19, name: "K. Lokanath", category: "BC", status: "Absent" },
  { id: 20, name: "D. Anirudh", category: "BC", status: "Present" },
  { id: 21, name: "S. Kumar", category: "BC", status: "Absent" },
  { id: 22, name: "S. Mahendar", category: "BC", status: "Present" },
  { id: 23, name: "M. Sandeep", category: "BC", status: "Present" },
  { id: 24, name: "M. Lohith", category: "BC", status: "Present" },
  { id: 25, name: "N. Sreedhar", category: "BC", status: "Present" },
  { id: 26, name: "R. Eekshith", category: "BC", status: "Absent" },
  { id: 27, name: "D. Kumar", category: "BC", status: "Present" },
  { id: 28, name: "B. Laxmi Kanth", category: "BC", status: "Present" },
  { id: 29, name: "G. Venkatesh", category: "BC", status: "Present" },
  { id: 30, name: "M. Harshavardhan", category: "SC", status: "Present" },
  { id: 31, name: "M. Chandu", category: "SC", status: "Absent" },
  { id: 32, name: "P. Ravi", category: "SC", status: "Absent" },
  { id: 33, name: "N. Vamshi", category: "SC", status: "Absent" },
  { id: 34, name: "K. Nikhil", category: "ST", status: "Present" }
];

// ===== 24-HOUR RESET =====
const lastReset = Number(localStorage.getItem("lastResetTime"));
const now = Date.now();

if (!lastReset || now - lastReset > 24 * 60 * 60 * 1000) {
  const resetData = students.map(s => ({ ...s, status: "Present" }));
  localStorage.setItem("attendanceData", JSON.stringify(resetData));
  localStorage.setItem("lastResetTime", now);
}

// ===== LOAD DATA =====
let attendance = JSON.parse(localStorage.getItem("attendanceData")) || students;

// ===== TRIM ALL NAMES =====
attendance = attendance.map(s => ({ ...s, name: s.name.trim() }));

// ===== RENDER TABLE =====
function renderTable() {
  const table = document.getElementById("studentTable");
  table.innerHTML = "";

  attendance.forEach((student, index) => {
    const row = document.createElement("tr");
    row.className = student.status === "Absent" ? "absent" : "present";

    
     function toggleStatus(index) {
  attendance[index].status = attendance[index].status === "Present" ? "Absent" : "Present";
  localStorage.setItem("attendanceData", JSON.stringify(attendance));
  renderTable(); // re-render table to update row colors and button text
  updateCounts();
}
    `;

    table.appendChild(row);
  });
}

// ===== UPDATE COUNTS =====
function updateCounts() {
  const total = attendance.length;
  const absent = attendance.filter(s => s.status === "Absent").length;
  const present = total - absent;

  document.getElementById("total").innerText = total;
  document.getElementById("present").innerText = present;
  document.getElementById("absent").innerText = absent;
}

// ===== MARK ABSENT FUNCTION =====
function markAbsent(index, isChecked) {
  attendance[index].status = isChecked ? "Absent" : "Present";
  localStorage.setItem("attendanceData", JSON.stringify(attendance));

  // Update row color instantly
  const table = document.getElementById("studentTable");
  const row = table.rows[index];
  row.className = isChecked ? "absent" : "present";

  updateCounts();
}

// ===== INITIALIZE =====
renderTable();
updateCounts();