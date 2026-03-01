import Room from "../models/Room.js";

/*
GET ALL ROOMS
*/
const getAllRooms = async (req, res) => {
  try {
    const { search } = req.query;

    const query = search
      ? { roomId: { $regex: search.toUpperCase(), $options: "i" } }
      : {};

    const rooms = await Room.find(query)
      .sort({ roomId: 1 })
      .lean(); // faster read

    return res.status(200).json(rooms);
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

/*
CREATE ROOM
*/
const createRoom = async (req, res) => {
  try {
    const { roomId, buildingName, floor, roomType } = req.body;

    if (!roomId || !buildingName || floor === undefined) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const normalizedRoomId = roomId.toUpperCase().trim();

    const room = await Room.create({
      roomId: normalizedRoomId,
      buildingName: buildingName.trim(),
      floor,
      roomType,
    });

    return res.status(201).json({
      message: "Room created successfully",
      room,
    });
  } catch (error) {
    // Handle duplicate key error (more efficient than findOne first)
    if (error.code === 11000) {
      return res.status(400).json({ message: "Room already exists" });
    }

    return res.status(500).json({ message: "Server error" });
  }
};

/*
UPDATE OCCUPANCY
*/
const updateRoom = async (req, res) => {
  try {
    const roomId = req.params.roomId.toUpperCase();
    const { isOccupied } = req.body;

    if (typeof isOccupied !== "boolean") {
      return res
        .status(400)
        .json({ message: "isOccupied must be boolean" });
    }

    const room = await Room.findOneAndUpdate(
      { roomId },
      {
        isOccupied,
        lastUpdated: new Date(),
      },
      {
        new: true,
        runValidators: true,
      }
    ).lean();

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    return res.status(200).json({
      message: "Occupancy updated",
      room,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

/*
DELETE ROOM
*/
const deleteRoom = async (req, res) => {
  try {
    const roomId = req.params.roomId.toUpperCase();

    const room = await Room.findOneAndDelete({ roomId }).lean();

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    return res.status(200).json({
      message: "Room deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

export { getAllRooms, createRoom, updateRoom, deleteRoom };