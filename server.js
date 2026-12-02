
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Assignment = require("./models/Assignment.js");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("StudyTrack Backend is Running!");
});

// GET - Retrieve all assignments
app.get("/api", async (req, res) => {
    try {
        const assignments = await Assignment.find()
            .sort({ dueDate: 1 });

        res.status(200).json(assignments);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve assignments"
        });
    }
});

// GET - Retrieve a specific assignment
app.get("/api/:id", async (req, res) => {
    try {
        const assignment = await Assignment.findById(
            req.params.id
        );

        if (!assignment) {
            return res.status(404).json({
                message: "Assignment not found"
            });
        }

        res.status(200).json(assignment);
    } catch (error) {
        res.status(400).json({
            message: "Invalid assignment ID"
        });
    }
});

// POST - Create a new assignment
app.post("/api", async (req, res) => {
    try {
        const assignment = new Assignment({
            title: req.body.title,
            course: req.body.course,
            description: req.body.description,
            dueDate: req.body.dueDate,
            priority: req.body.priority,
            completed: false
        });

        const savedAssignment = await assignment.save();

        res.status(201).json(savedAssignment);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// PUT - Update an existing assignment
app.put("/api/:id", async (req, res) => {
    try {
        const assignment = await Assignment.findByIdAndUpdate(
            req.params.id,
            {
                title: req.body.title,
                course: req.body.course,
                description: req.body.description,
                dueDate: req.body.dueDate,
                priority: req.body.priority
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!assignment) {
            return res.status(404).json({
                message: "Assignment not found"
            });
        }

        res.status(200).json(assignment);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// PATCH - Update assignment completion status
app.patch("/api/:id/complete", async (req, res) => {
    try {
        if (typeof req.body.completed !== "boolean") {
            return res.status(400).json({
                message: "Completed must be true or false"
            });
        }

        const assignment = await Assignment.findByIdAndUpdate(
            req.params.id,
            { completed: req.body.completed },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!assignment) {
            return res.status(404).json({
                message: "Assignment not found"
            });
        }

        res.status(200).json(assignment);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// DELETE - Remove an assignment
app.delete("/api/:id", async (req, res) => {
    try {
        const assignment = await Assignment.findByIdAndDelete(
            req.params.id
        );

        if (!assignment) {
            return res.status(404).json({
                message: "Assignment not found"
            });
        }

        res.status(200).json({
            message: "Assignment deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Handle malformed JSON requests
app.use((error, req, res, next) => {
    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON request"
        });
    }

    next(error);
});

// Server port
const PORT = process.env.PORT || 3000;

// Connect to MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(PORT, "0.0.0.0", () => {
            console.log(
                `Server running on port ${PORT}`
            );
        });
    })
    .catch((error) => {
        console.error(
            "MongoDB connection failed:",
            error.message
        );

        process.exit(1);
    });
