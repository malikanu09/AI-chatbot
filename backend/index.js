import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import chatbotRoutes from './routes/chatbot.route.js';

const app = express();
dotenv.config();


app.use(cors()); 
app.use(express.json()); 

const PORT = process.env.PORT || 4002;


app.get('/', (req, res) => {
    res.send("Server is running!");
});


app.use("/bot/v1", chatbotRoutes);

// Database Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => { 
    console.log("Connected to MongoDB");
  
    app.listen(PORT, () => {
        console.log(`Server active on port ${PORT}`);
    });
})
.catch(err => console.log("MongoDB Error: ", err));