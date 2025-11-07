// 1️⃣ Required packages
const express = require('express');
const mongoose = require('mongodb'); // ✅ only once

const app = express();
app.use(express.json());

// 2️⃣ MongoDB connection
const mongoURI = "mongodb://127.0.0.1:27017/friendsDB";

mongoose.connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected successfully"))
.catch(err => console.log("MongoDB connection error:", err));

// 3️⃣ Mongoose schema & model
const friendSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true }
});

const Friend = mongoose.model('Friend', friendSchema);

// 4️⃣ Helper function to validate names
function isValidName(name) {
    const nameRegex = /^[A-Za-z\s]+$/;
    return nameRegex.test(name);
}

// ------------------ Routes ------------------

// GET all friends
app.get('/friends', async (req, res) => {
    try {
        const friends = await Friend.find();
        res.status(200).json({ message: "List of friends", friends });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err });
    }
});

// POST - add a new friend
app.post('/friends', async (req, res) => {
    const { name, email } = req.body;

    if (!name || typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ message: "Name is required and must be a valid string" });
    }
    if (!email || typeof email !== 'string' || email.trim() === '') {
        return res.status(400).json({ message: "Email is required" });
    }
    if (!isValidName(name)) {
        return res.status(400).json({ message: "Name must contain only alphabets and spaces" });
    }

    try {
        const newFriend = new Friend({ name: name.trim(), email: email.trim() });
        await newFriend.save();
        res.status(201).json({ message: "Friend added successfully", friend: newFriend });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err });
    }
});

// PUT - update a friend by ID
app.put('/friends/:id', async (req, res) => {
    const id = req.params.id;
    const { name, email } = req.body;

    if (!name || typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ message: "Name is required" });
    }
    if (!isValidName(name)) {
        return res.status(400).json({ message: "Name must contain only alphabets and spaces" });
    }

    try {
        const updatedFriend = await Friend.findByIdAndUpdate(
            id,
            { name: name.trim(), email: email ? email.trim() : undefined },
            { new: true } // return the updated document
        );
        if (!updatedFriend) {
            return res.status(404).json({ message: "Friend not found" });
        }
        res.status(200).json({ message: "Friend updated successfully", friend: updatedFriend });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err });
    }
});

// DELETE - delete a friend by ID
app.delete('/friends/:id', async (req, res) => {
    const id = req.params.id;

    try {
        const deletedFriend = await Friend.findByIdAndDelete(id);
        if (!deletedFriend) {
            return res.status(404).json({ message: "Friend not found" });
        }
        res.status(200).json({ message: "Friend deleted successfully", friend: deletedFriend });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err });
    }
});

// 5️⃣ Start server
const port = 5001;
app.listen(port, () => {
    console.log("Server started on port " + port);
});
