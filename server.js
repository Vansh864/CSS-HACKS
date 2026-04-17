const express = require('express');
const cors = require('cors');
const rootDir = require("./utlis/pathUtlis");
const path = require("path");
const bodyParser = require("body-parser");
const jwt = require('jsonwebtoken');
const SECRET_KEY = "campus_super_secret_key";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(rootDir.rootDir, "public")));



// Temporary "Database" in memory
let complaints = [
    { id: 1, category: 'Mess', description: 'Food is cold', status: 'Pending', assignedTo: 'Mess Warden' }
];

app.use(bodyParser.urlencoded());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(path.join(rootDir.rootDir, "views", "index.html"));
});

// Route to get all complaints
app.get('/api/issues', (req, res) => {
    res.json(complaints);
});

// Route to receive new complaint
app.post('/api/issues', (req, res) => {
    const { category, description } = req.body;
    
    const newComplaint = {
        id: Date.now(), // Unique ID using timestamp
        category,
        description,
        status: 'Pending',
        assignedTo: category + ' Dept' // Basic auto-routing
    };
    
    complaints.push(newComplaint);
    res.status(201).json(newComplaint);
});

app.put('/api/issues/:id', (req, res) => {
    const { id } = req.params;
    const { status, role } = req.body;

    // Authority Check: Only 'admin' can change status
    if (role !== 'admin') {
        return res.status(403).json({ message: "Forbidden: You are not an admin" });
    }

    const issue = complaints.find(c => c.id == id);
    if (issue) {
        issue.status = status;
        res.json(issue);
    } else {
        res.status(404).json({ message: "Issue not found" });
    }
});

app.listen(3000, () => {
    console.log(`Server running on http://localhost:3000`);
});