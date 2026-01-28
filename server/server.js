import express from "express"
import cors from "cors"
import "dotenv/config"
import connectDB from "./config/mongodb.js"
import userRouter from "./routes/userRouter.js"
import imageRouter from "./routes/imageRouter.js"

const PORT = process.env.PORT || 4000

const app = express();

app.use(express.json())
app.use(cors())
app.use(express.urlencoded({ extended: true}))

await connectDB()

app.use('/api/user',userRouter)
app.use('/api/image',imageRouter)
app.get('/',(req,res)=> res.send("API working"))

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API endpoint not found' })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err)
  res.status(500).json({ success: false, message: 'Internal server error' })
})

// server is listening
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
process.on('error', (err) => {
  console.error('Failed to start server:', err);
});