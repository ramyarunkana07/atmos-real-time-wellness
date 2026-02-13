// Atmos – Real-Time Team Wellness Monitor
// Main Server Entry Point

// Import required modules
const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const dotenv = require("dotenv");
const cors = require('cors');
const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/userRoutes");
const wellnessRoutes = require("./routes/wellness");

// Middleware
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

// Load environment variables immediately
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();

// Create HTTP Server for Socket.io
const server = http.createServer(app);

// Configuration
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";
const PORT = process.env.PORT || 5000;

// Initialize Socket.io with Security
const io = new Server(server, {
  cors: {
    origin: CLIENT_URL, // Restrict to client URL
    methods: ["GET", "POST"],
    credentials: true,
  }
});

// Middleware
app.use(cors({
    origin: CLIENT_URL,
    credentials: true
}));
app.use(express.json()); // Parse JSON bodies

// Inject socket.io instance into request object for controllers
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Real-Time Event Handlers (Atmos Logic)
io.on("connection", (socket) => {
  console.log(`User Connected: ${socket.id} (Real-Time Active)`);

  // Managers join 'admin' room
  socket.on("join_admin", () => {
    socket.join("admin");
    console.log(`User ${socket.id} joined admin room`);
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected", socket.id);
  });
});

// clean API Routes (v1)
app.use("/api/auth", authRoutes);       // Authentication
app.use("/api/wellness", wellnessRoutes); // Main business logic
app.use("/api/admin", wellnessRoutes);    // Admin access (can be separated later)

// Root Endpoint for Health Check
app.get("/", (req, res) => {
    res.send("Atmos Backend is Running...");
});

// Error handling middleware
app.use(notFound); // Handle 404 errors
app.use(errorHandler); // Handle other errors

// Start the server
server.listen(
    PORT,
    console.log(`\n✅ Atmos Server running on PORT ${PORT}`)
);