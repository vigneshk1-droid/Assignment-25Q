// ============================================================
// script.js — Registration Form Logic
// Covers: Q10, Q11, Q12, Q13, Q15, Q19, Q20, Q23, Q24, Q25
// ============================================================

// Q10 — Print current date in console
console.log(new Date());

// ── Q24 — Update progress bar as user fills required fields ──
var fields = document.querySelectorAll("input[required]");

function updateProgress() {
  var filled = 0;
  fields.forEach(function(f) {
    if (f.type === "checkbox") {
      if (f.checked) filled++;
    } else {
      if (f.value.trim() !== "") filled++;
    }
  });
  var pct = Math.round((filled / fields.length) * 100);
  document.getElementById("formProgress").value = pct;
  document.getElementById("pct").textContent = pct + "%";
}

fields.forEach(function(f) {
  f.addEventListener("input", updateProgress);
  f.addEventListener("change", updateProgress);
});

// ── Q12 + Q13 + Q23 — Preview name feature ──
function showName() {
  // Q12 — get value from input with id="name"
  var name = document.getElementById("name").value;

  // Q13 — display entered name inside paragraph id="demo"
  document.getElementById("demo").innerHTML = name;

  // Q23 — change text of button when clicked
  document.getElementById("previewBtn").innerHTML = "Updated!";
  setTimeout(function() {
    document.getElementById("previewBtn").innerHTML = "Preview";
  }, 1500);
}

// ── Q15 — Function that shows alert "Hello" ──
function showMsg() {
  alert("Hello");
}

// ── Q25 — Prevent form submission + run all validations ──
function handleSubmit(event) {
  event.preventDefault(); // Q25 — prevent default form submission

  // Q19 — Check if a number is greater than 10
  var rating = parseInt(document.getElementById("rating").value);
  if (rating > 10) {
    console.log("Greater"); // Q19
  }

  // Q20 — Add two numbers and print result
  var a = 5;
  var b = 3;
  var sum = a + b;
  console.log(sum); // Q20

  // Q11 — Change background color of page to yellow
  document.body.style.backgroundColor = "yellow";
  setTimeout(function() {
    document.body.style.backgroundColor = "";
  }, 800);

  // Q22 — Show success message (styled with flexbox in CSS)
  var msg = document.getElementById("successMsg");
  msg.style.display = "flex";

  // Q23 — Change text of submit button when clicked
  document.getElementById("submitBtn").innerHTML = "Registered ✓";
}
