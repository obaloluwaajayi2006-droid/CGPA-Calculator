function checkGrade() {
  let score = Number(studentsCGPA.value);
  let output = document.getElementById("showGrade");

  if (score >= 4.5 && score <= 5) {
    output.innerHTML = '🎓 First Class';
    output.style.color = '#198754'; // green
  } else if (score >= 3.5 && score < 4.5) {
    output.innerHTML = '🥈 Second Class Upper';
    output.style.color = '#0d6efd'; // blue
  } else if (score >= 2.5 && score < 3.5) {
    output.innerHTML = '🥉 Second Class Lower';
    output.style.color = '#ffc107'; // yellow
  } else if (score >= 1 && score < 2.5) {
    output.innerHTML = '🎯 Third Class / Pass';
    output.style.color = '#fd7e14'; // orange
  } else {
    output.innerHTML = '⚠️ Enter a valid CGPA between 1.0 and 5.0';
    output.style.color = '#dc3545'; // red
  }

  // Trigger smooth reveal animation
  output.classList.add("show");
}
