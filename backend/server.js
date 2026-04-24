const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

//  MongoDB Connection (your DB)
mongoose.connect("mongodb+srv://charan:charan123@cluster0.43mvqkc.mongodb.net/taskDB?retryWrites=true&w=majority")
.then(() => console.log("DB Connected"))
.catch(err => console.log(err));

// Routes
const taskRoutes = require('./routes/taskRoutes');
app.use('/tasks', taskRoutes);

// Server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});