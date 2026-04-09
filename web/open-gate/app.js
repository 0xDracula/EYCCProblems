const express = require("express");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

let db = new sqlite3.Database(":memory:");

db.serialize(() => {
    db.run("CREATE TABLE users (username TEXT, password TEXT)");
    const adminPass = process.env.ADMIN_PASS;
    db.run("INSERT INTO users VALUES (?, ?)", ["admin", adminPass]);
    db.run("INSERT INTO users VALUES ('guest', 'guest')");
});

const flag = process.env.FLAG;

app.get("/", (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>Login</title>
        <style>
            body {
                background: #0f172a;
                color: #f8fafc;
                font-family: Arial, sans-serif;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
                margin: 0;
            }
            .container {
                background: #1e293b;
                padding: 30px;
                border-radius: 12px;
                box-shadow: 0px 4px 15px rgba(0,0,0,0.4);
                width: 320px;
                text-align: center;
            }
            h1 {
                margin-bottom: 20px;
                font-size: 24px;
                color: #38bdf8;
            }
            form {
                display: flex;
                flex-direction: column;
                gap: 15px;
            }
            label {
                font-size: 14px;
                text-align: left;
                color: #e2e8f0;
            }
            input {
                padding: 10px;
                border: none;
                border-radius: 8px;
                background: #334155;
                color: #f1f5f9;
                outline: none;
            }
            input[type="submit"] {
                background: #38bdf8;
                color: #0f172a;
                font-weight: bold;
                cursor: pointer;
                transition: background 0.2s;
            }
            input[type="submit"]:hover {
                background: #0ea5e9;
            }
            .alert {
                margin-top: 15px;
                color: #f87171;
                font-size: 14px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>Sign in</h1>
            <form method="POST" action="/flag">
                <label>Username:</label>
                <input name="username" required>
                <label>Password:</label>
                <input type="password" name="password" required>
                <input type="submit" value="Login">
            </form>
            ${req.query.alert ? `<p class="alert">${req.query.alert}</p>` : ""}
        </div>
    </body>
    </html>
    `);
});

app.post("/flag", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const query = `SELECT * FROM users WHERE username='${username}' AND password='${password}' COLLATE NOCASE`;

    db.all(query, (err, rows) => {
        try {
            if (rows.length === 0) {
                res.redirect("/?alert=" + encodeURIComponent("you are not admin :("));
            } else if (rows[0].username === "admin") {
                res.redirect("/?alert=" + encodeURIComponent(flag));
            } else {
                res.redirect("/?alert=" + encodeURIComponent("you are not admin :("));
            }
        } catch (e) {
            res.status(500).end();
        }
    });
});

app.listen(port, () => {
    console.log(`orm-bad running at http://localhost:${port}`);
});
