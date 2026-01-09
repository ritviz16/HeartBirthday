function checkPassword() {
  const pass = document.getElementById("password");
  const error = document.getElementById("error");
  const lockBox = document.querySelector(".lock-box");

  if (pass.value === "143") {
    document.getElementById("lockScreen").classList.remove("active");
    document.getElementById("screen1").classList.add("active");
  } else {
    error.style.display = "block";
    lockBox.classList.add("shake");

    setTimeout(() => {
      lockBox.classList.remove("shake");
    }, 400);
  }
}

function goToScreen(num) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById("screen" + num).classList.add("active");

  if (num === 3) {
    document.getElementById("bgMusic").play().catch(() => {});
  }
}
