import express from "express";
import { createRoom, deleteRoom, getAllRooms,updateRoom } from "../controllers/Room.js";



const router=express.Router();


router.get("/",getAllRooms);
router.post("/",createRoom);
router.patch("/:roomId/occupancy",updateRoom);
router.delete("/:roomId",deleteRoom);

export default router;

