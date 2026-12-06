const express = require("express");
const router = express.Router();
const { readData } = require("../utils/jsonStore");

// Get all rooms
router.get("/", (req, res) => {
    const rooms = readData("rooms.json");
    res.json(rooms);
});

// Get a room by its ID
router.get("/:id", (req, res) => {
    const rooms = readData("rooms.json");
    const room = rooms.find(room => room.id === req.params.id);

    if (room) {
        res.json(room);
    } else {
        res.status(404).json({ error: "Room not found" });
    }
});

module.exports = router;