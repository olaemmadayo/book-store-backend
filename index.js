// app.js
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");

const PORT = process.env.PORT || 5000;
require("dotenv").config();

//midlleware
app.use(express.json());
app.use(
  cors({
    origin: ['http://localhost:5173', 'https://book-app-frontend-snowy-psi.vercel.app'],
    credentials: true,
  })
);

//routes
const bookRoutes = require("./src/books/book.route.js");
const orderRoutes = require("./src/orders/order.route.js");
const userRoutes = require("./src/users/user.route.js");
const adminRoutes = require("./src/stats/admin.stats.js");
app.use("/api/books", bookRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/auth", userRoutes);
app.use("/api/admin", adminRoutes);

async function main() {
  if (!process.env.DB_URL) {
    throw new Error("DB_URL environment variable is not set.");
  }
  try {
    await mongoose.connect(process.env.DB_URL);
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error.message);
    throw error;
  }
}

// Define routes outside of main()
app.get("/", (req, res) => {
  res.send("Book Store server APP");
});

main()
  .then(() => {
    console.log("mongoDb connected successfully");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.log(err));
