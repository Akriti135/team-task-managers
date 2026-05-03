const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/tasks', require('./routes/tasks'));
app.use('/api/tasks', require('./routes/taskRoutes'));

// --- DEPLOYMENT SETTINGS (IMPORTANT) ---
if (process.env.NODE_ENV === 'production') {
    // CHANGE: path.join(__dirname, '..', 'frontend', 'build') 
    // Yeh server ko backend folder se bahar nikal kar frontend/build mein le jayega
    app.use(express.static(path.join(__dirname, '..', 'frontend', 'build')));

    app.get('*', (req, res) => {
        res.sendFile(path.resolve(__dirname, '..', 'frontend', 'build', 'index.html'));
    });
}

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => console.log(`Server & DB Running on port ${PORT}...`));
    })
    .catch(err => console.log("DB Connection Error: ", err));