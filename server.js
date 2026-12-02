const express = require("express");

const app = express();

app.use(express.static("public"));
app.use(express.json());

let tasks = [];
let users = [];

app.post("/register",(req,res)=>{
    const info = req.body;

    users.push(info);
});

app.post("/login",(req,res)=>{

});

app.post("/logout",(req,res)=>{

});

// GET
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// POST
app.post("/tasks", (req, res) => {
    const task = req.body;

    tasks.push(task);

    res.status(201).json(task);
});

// PUT
app.put("/tasks/:id", (req, res) => {
    const id = req.params.id;

    const task = tasks.find(item => item.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    task.title = req.body.title;

    res.json(task);
});

// DELETE
app.delete("/tasks/:id", (req, res) => {
    const id = req.params.id;

    const index = tasks.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks.splice(index, 1);

    res.json({
        message: "Task deleted successfully"
    });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});