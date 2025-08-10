import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import errorHandling from "./middleware/errorHandler.js";
import createUserTable from "./data/createUserTable.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

//Middleware
app.use(express.json());
app.use(cors());

//Routes
app.use("/api", userRoutes);

//Testing postgres connection
app.get('/', async (req, res) => {
    try {
        const result = await pool.query("SELECT current_database()");
        res.send(`The database name is: ${result.rows[0].current_database}`);
    } catch (error) {
        console.error('Database connection error:', error.message);
        res.status(500).send(`Database connection failed: ${error.message}`);
    }
});

//Error handling middleware (should be last)
app.use(errorHandling);

createUserTable();

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});