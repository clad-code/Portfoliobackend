require("dotenv").config();
const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose')
const projectsRouter = require('./routes/projects.routes')
const messagesRouter = require('./routes/messages.routes')
const adminRouter = require('./routes/admin.routes')
const app = express()

//Middlewares
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use('/api',projectsRouter)
app.use('/api',messagesRouter)
app.use('/api',adminRouter)

const PORT = 5000 || process.env.PORT

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB successfully...");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}...`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
});