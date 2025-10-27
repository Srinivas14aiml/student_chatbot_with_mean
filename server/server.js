import express from 'express';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js'; // <- path to your auth routes
import todoRoutes from './routes/todoRoutes.js'; 
import chatRoutes from './routes/chatRoutes.js'; // your existing chat API
import reviewRoutes from './routes/reviewRoutes.js';

const app = express();
app.use(express.json());

// CORS (optional if frontend served separately)
import cors from 'cors';
app.use(cors());

// Routes
app.use('/api', authRoutes);
app.use('/api/todo', todoRoutes);
app.use('/api', chatRoutes); // your chatbot APIs
// Reviews API (mounted before static so API calls don't fall through to frontend)
app.use('/api/reviews', reviewRoutes);

// Serve frontend (if needed)
app.use(express.static('public')); // put index.html, login.html, signup.html in /public

// MongoDB
mongoose.connect('mongodb://localhost:27017/studentbot', { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
})
.then(()=>console.log('✅ MongoDB connected'))
.catch(err=>console.log(err));

// Start server
const PORT = process.env.PORT || 9999;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
