import express from 'express';
// Yahan 'controller' ki jagah 'controllers' kiya
import { Message } from '../controllers/chatbot.message.js';

const router = express.Router();

// Ye path ab Postman mein aise chalega: /bot/v1/message
router.post("/message", Message);

export default router;