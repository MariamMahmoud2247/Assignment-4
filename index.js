const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;
const filePath = "./users.json";

app.use(express.json());


// Helper function
const readUsers = () => JSON.parse(fs.readFileSync(filePath));
const writeUsers = (data) => fs.writeFileSync(filePath, JSON.stringify(data));


//  Add User
app.post("/user", (req, res) => {
    const newUser = req.body;
    const users = readUsers();

    const exists = users.find(u => u.email === newUser.email);
    if (exists) return res.send("Email already exists");

    newUser.id = Date.now();
    users.push(newUser);

    writeUsers(users);
    res.send("User added");
});


// Update User
app.patch("/user/:id", (req, res) => {
    const id = req.params.id;
    const users = readUsers();

    const user = users.find(u => u.id == id);
    if (!user) return res.send("User not found");

    Object.assign(user, req.body);

    writeUsers(users);
    res.send("User updated");
});


//  Delete User
app.delete("/user/:id", (req, res) => {
    const id = req.params.id;
    let users = readUsers();

    users = users.filter(u => u.id != id);

    writeUsers(users);
    res.send("User deleted");
});


//  Get by Name (Query)
app.get("/user/getByName", (req, res) => {
    const { name } = req.query;
    const users = readUsers();

    const result = users.filter(u => u.name.toLowerCase() === name.toLowerCase());
    res.json(result);
});


//  Get All Users
app.get("/user", (req, res) => {
    const users = readUsers();
    res.json(users);
});


//  Filter by Age
app.get("/user/filter", (req, res) => {
    const { minAge } = req.query;
    const users = readUsers();

    const result = users.filter(u => u.age >= minAge);
    res.json(result);
});


//  Get User by ID
app.get("/user/:id", (req, res) => {
    const id = req.params.id;
    const users = readUsers();

    const user = users.find(u => u.id == id);
    res.json(user || "User not found");
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});