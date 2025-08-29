let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = null;

let courses = [
  { name: "Data Structures", seats: 40 },
  { name: "Algorithms", seats: 40 },
  { name: "Operating Systems", seats: 40 },
  { name: "Database Systems", seats: 40 },
  { name: "Computer Networks", seats: 40 },
  { name: "Machine Learning", seats: 40 }
];

function showLogin() {
  document.getElementById("registerPage").style.display = "none";
  document.getElementById("loginPage").style.display = "block";
}

function showRegister() {
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("registerPage").style.display = "block";
}

function register() {
  let username = document.getElementById("regUsername").value;
  let password = document.getElementById("regPassword").value;

  if (users.find(u => u.username === username)) {
    alert("User already exists!");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registered successfully!");
  showLogin();
}

function login() {
  let username = document.getElementById("loginUsername").value;
  let password = document.getElementById("loginPassword").value;

  let user = users.find(u => u.username === username && u.password === password);

  if (user) {
    currentUser = username;
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    document.getElementById("currentUser").innerText = username;
    loadCourses();
  } else {
    alert("Invalid login!");
  }
}

function loadCourses() {
  let list = document.getElementById("courseList");
  list.innerHTML = "";
  courses.forEach((c, index) => {
    let li = document.createElement("li");
    li.innerHTML = `${c.name} - Seats Left: ${c.seats} <button onclick="enroll(${index})">Request</button>`;
    list.appendChild(li);
  });
}

function enroll(index) {
  if (courses[index].seats > 0) {
    courses[index].seats--;
    alert("Request sent successfully!");
    loadCourses();
  } else {
    alert("Course Full!");
  }
}
