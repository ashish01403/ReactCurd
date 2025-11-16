import express from 'express' 
import connectDB from './db.js';
import dotenv from "dotenv";
import router from './routes/routes.js';
import cors from 'cors';
dotenv.config();

const app = express();

connectDB()
app.use(express.json());
app.use(cors());

// app.use("/api/users", userRoutes);

// ✅ Routes
app.use("/api/users", router);

app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

app.listen(process.env.PORT,()=>{
    console.log("Server running");
    
})