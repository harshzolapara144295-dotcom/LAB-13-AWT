require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const path = require('path'); 
const app = express();

const PORT = process.env.PORT || 3000; 

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); 

let students = [
    { id: 1, name: "Harsh", email: "harsh@example.com", course: "CE" }
];
let currentId = 2;

app.get('/api/students', (req, res) => {
    res.json({ data: students });
});

app.post('/api/students', (req, res) => {
    const { name, email, course } = req.body;
    if (!name || !email || !course) return res.status(400).json({ message: "All fields required" }); 
    const student = { id: currentId++, name, email, course };
    students.push(student);
    res.json(student);
});

// Use this simplified version to avoid PathError
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});