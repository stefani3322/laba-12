const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// Тестовые данные (обычно хранятся в БД)
const USERS = [
    { login: "admin", password: "12345" },
    { login: "user", password: "qwerty" }
];

// API логина
app.post("/login", (req, res) => {
    const { login, password } = req.body;

    const user = USERS.find(
        u => u.login === login && u.password === password
    );

    if (user) {
        res.json({ success: true, message: "Login OK!" });
    } else {
        res.json({ success: false, message: "Неверный логин или пароль" });
    }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
