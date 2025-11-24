function login() {
    const login = document.getElementById("login").value;
    const password = document.getElementById("password").value;

    fetch("/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ login, password })
    })
    .then(res => res.json())
    .then(data => {
        const resBox = document.getElementById("result");
        if (data.success) {
            resBox.style.color = "green";
        } else {
            resBox.style.color = "red";
        }
        resBox.textContent = data.message;
    });
}
