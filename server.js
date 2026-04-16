const express = require('express');
const cors = require('cors');
const rootDir = require("./utlis/pathUtlis");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(express.static(path.join(rootDir.rootDir, "public")));

// Temporary "Database" in memory
let complaints = [
    { id: 1, category: 'Mess', description: 'Food was cold today', status: 'Resolved' }
];

app.use(bodyParser.urlencoded());

app.get('/', (req, res) => {
    res.sendFile(path.join(rootDir.rootDir, "views", "index.html"));
});

// Route to get all complaints
app.get('/api/issues', (req, res) => {
    res.json(complaints);
});

// Route to receive new complaint
app.post('/api/issues', (req, res) => {
    const newComplaint = {
        id: complaints.length + 1,
        ...req.body
    };
    
    // Logic for "Smart Routing"
    console.log(`Routing to: ${newComplaint.category} Department`);
    
    complaints.push(newComplaint);
    res.status(201).json(newComplaint);
});

app.listen(3000, () => {
    console.log(`Server running on http://localhost:3000`);
});