import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md text-center">

        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          College Room Management
        </h1>

        <p className="text-gray-500 mb-8">
          View and manage classroom occupancy across campus.
        </p>

        <button
          onClick={() => navigate("/rooms")}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-md"
        >
          View All Rooms
        </button>

      </div>
    </div>
  );
}

export default Home;