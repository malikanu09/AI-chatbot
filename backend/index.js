import cors from 'cors'; // Frontend connection ke liye zaroori hai
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import chatbotRoutes from './routes/chatbot.route.js'; // '.' hataya aur 'chatbotRoutes' naam rakha

const app = express();
dotenv.config();

// Middlewares
app.use(cors()); 
app.use(express.json()); 

const PORT = process.env.PORT || 4002;

// Simple Home Route
app.get('/', (req, res) => {
    res.send("Server is running!");
});

// Middleware for routes
// Yahan "/bot/v1" mein slash (/) lagaya aur variable name match kiya
app.use("/bot/v1", chatbotRoutes);

// Database Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => { 
    console.log("Connected to MongoDB");
    // Listen sirf yahan hoga jab DB connect ho jaye
    app.listen(PORT, () => {
        console.log(`Server active on port ${PORT}`);
    });
})
.catch(err => console.log("MongoDB Error: ", err));