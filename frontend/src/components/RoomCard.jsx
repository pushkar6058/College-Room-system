import axios from "axios";

function RoomCard({ room, onUpdate }) {

  const handleToggle = async () => {
    try {
      const res = await axios.patch(
        `http://localhost:3000/api/rooms/${room.roomId}/occupancy`,
        { isOccupied: !room.isOccupied }
      );

      onUpdate(res.data.room);
    } catch (error) {
      console.error("Error updating occupancy");
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 flex justify-between items-center">

      <div>
        <h3 className="font-semibold">{room.roomId}</h3>
        <p className="text-sm text-gray-500">
          {room.buildingName} • Floor {room.floor}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <span className={room.isOccupied ? "text-red-600" : "text-green-600"}>
          {room.isOccupied ? "Occupied" : "Available"}
        </span>

        <button
          onClick={handleToggle}
          className={`relative inline-flex h-6 w-11 items-center rounded-full ${
            room.isOccupied ? "bg-red-500" : "bg-green-500"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
              room.isOccupied ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>

    </div>
  );
}

export default RoomCard;