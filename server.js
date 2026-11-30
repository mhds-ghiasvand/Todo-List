const express = require("express");

const app = express();
app.use(express.static("public"));
app.use(express.json());

let tasks = [];

app.post("/tasks", (req, res) => {
    console.log(req.body);
    res.send("Task received!");
});

app.get("/tasks",(req,res)=>{
    console.log(tasks)
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
