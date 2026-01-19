function signup() {
  fetch("/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: document.getElementById("sEmail").value,
      password: document.getElementById("sPassword").value
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      alert("Signup successful");
    } else {
      alert(data.message);
    }
  });
}

function login() {
  fetch("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      localStorage.setItem("login", "true"); // 👈 SITE SE ATTACH
      window.location.href = "/index.html";
    } else {
      alert("Invalid login");
    }
  });
}

    document.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", () => {
        const id = card.getAttribute("data-id");
        window.location.href = "product.html?id=" + id;
    });
});

