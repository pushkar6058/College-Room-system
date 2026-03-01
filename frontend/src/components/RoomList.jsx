import { useEffect, useState } from "react";
import axios from "axios";
import RoomCard from "./RoomCard";

function RoomsList() {
  const [rooms, setRooms] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/rooms");
      setRooms(res.data); // must be array
      console.log(res.data);
    } catch (error) {
      console.error("Error fetching rooms");
      setRooms([]);
    }
  };

  const handleRoomUpdate = (updatedRoom) => {
    setRooms((prev) =>
      prev.map((room) =>
        room.roomId === updatedRoom.roomId ? updatedRoom : room
      )
    );
  };

  const filteredRooms = Array.isArray(rooms)
    ? rooms.filter((room) =>
        room.roomId.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">

        <h2 className="text-2xl font-bold mb-6">All Rooms</h2>

        <input
          type="text"
          placeholder="Search by Room ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full mb-6 p-3 border rounded-lg"
        />

        <div className="grid gap-4">
          {filteredRooms.map((room) => (
            <RoomCard
              key={room._id}
              room={room}
              onUpdate={handleRoomUpdate}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default RoomsList;