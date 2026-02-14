import express from "express"
const app = express();
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

console.log("MONGO_URI:", process.env.MONGO_URI);

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected SuccessFully');
    } catch (err) {
        console.error('❌ DB connection error:', err.message);
        process.exit(1) // 1 means failure
    }
};


app.get("/", (req, res) => {
    res.send("Heloo irfannnn...")
})

const port = 3000

app.listen(port, () => {
    console.log("Server is running on port ", port);
    connectDB()
})

