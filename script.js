function signup() {
  let u = newUser.value;
  let p = newPass.value;

  localStorage.setItem("username", u);
  localStorage.setItem("password", p);

  alert("Signup done!");
  location.href = "login.html";
}

function login() {
  if (username.value === localStorage.getItem("username") &&
      password.value === localStorage.getItem("password")) {

    localStorage.setItem("loggedIn", "true");
    location.href = "index.html";
  } else {
    alert("Wrong details");
  }
}

function logout() {
  localStorage.setItem("loggedIn", "false");
  location.href = "login.html";
}

function checkLogin() {
  let area = document.getElementById("userArea");

  if (localStorage.getItem("loggedIn") === "true") {
    let user = localStorage.getItem("username");

    if (area) {
      area.innerHTML = `Hi ${user} | <a href="#" onclick="logout()">Logout</a>`;
    }

    let name = document.getElementById("userName");
    if (name) name.innerText = user;

  } else {
    if (area) area.innerHTML = `<a href="login.html">Login</a>`;

    if (location.pathname.includes("dashboard") || location.pathname.includes("course")) {
      alert("Login first!");
      location.href = "login.html";
    }
  }
}

function startQuiz(course) {
  quizBox.style.display = "block";

  if (course === "web") question.innerText = "HTML stands for?";
  if (course === "python") question.innerText = "Python is?";
  if (course === "c") question.innerText = "C is?";
  if (course === "java") question.innerText = "Java is?";
}

function checkAnswer(ans) {
  if (ans === 1) {
    result.innerText = "Correct!";
    localStorage.setItem("progress", "100");
  } else {
    result.innerText = "Wrong!";
  }
}

function completeCourse() {
  alert("Completed!");
  location.href = "dashboard.html";
}

function loadProgress() {
  let p = localStorage.getItem("progress");
  let bar = document.getElementById("progress-fill");

  if (bar && p) bar.style.width = p + "%";
}

window.onload = function () {
  checkLogin();
  loadProgress();
};

function loadProgress() {
  let p = localStorage.getItem("progress");
  let bar = document.getElementById("progress-fill");
  let text = document.getElementById("progress-text");

  if (bar && p) {
    bar.style.width = p + "%";
    if (text) text.innerText = p + "% Completed";
  }
}