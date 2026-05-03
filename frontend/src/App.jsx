import { useEffect, useState } from "react";
import axios from "axios";

import MapComponent from "./components/MapComponent";

function App() {

  const [trafficData, setTrafficData] = useState(null);

  const [start, setStart] = useState("");

  const [end, setEnd] = useState("");

  // Fetch Traffic Data

  const fetchTrafficData = async () => {

    try {

      const response = await axios.get(

        ` https://trafficflow-ai.onrender.com/traffic?start=${start}&end=${end}`

      );

      setTrafficData(response.data);

    }

    catch (error) {

      console.log(error);

    }
  };

  // Initial Load

  useEffect(() => {

    fetchTrafficData();

  }, []);

  // Loading Screen

  if (!trafficData) {

    return (

      <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center">

        <h1 className="text-4xl font-bold">

          Loading Dashboard...

        </h1>

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-[#0f172a] text-white p-6">

      {/* Header */}

      <div className="mb-10">

        <h1 className="text-5xl font-bold">

          🚦 TrafficFlow AI Pro

        </h1>

        <p className="text-gray-400 mt-3 text-lg">

          Pune Smart Route Traffic Dashboard

        </p>

      </div>

      {/* Search Section */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">

        {/* Start Input */}

        <input
          type="text"
          placeholder="Starting Point"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          className="p-4 rounded-xl bg-white text-black font-semibold outline-none border-2 border-blue-500"
        />

        {/* End Input */}

        <input
          type="text"
          placeholder="Destination"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
          className="p-4 rounded-xl bg-white text-black font-semibold outline-none border-2 border-blue-500"
        />

        {/* Button */}

        <button
          onClick={fetchTrafficData}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg p-4 transition duration-300"
        >
          🚦 Check Traffic
        </button>

      </div>

      {/* Route */}

      <div className="bg-[#1e293b] p-6 rounded-2xl mb-8 shadow-lg">

        <h2 className="text-3xl font-bold">

          📍 {trafficData.start} → {trafficData.end}

        </h2>

      </div>

      {/* Dashboard */}

      <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-10">

        {/* Current Speed */}

        <div className="bg-[#1e293b] p-6 rounded-2xl shadow-lg">

          <h2 className="text-xl font-semibold">

            Current Speed

          </h2>

          <p className="text-3xl font-bold mt-4">

            {trafficData.current_speed} km/h

          </p>

        </div>

        {/* Traffic */}

        <div className="bg-[#1e293b] p-6 rounded-2xl shadow-lg">

          <h2 className="text-xl font-semibold">

            Traffic

          </h2>

          <p className="text-3xl font-bold mt-4">

            {trafficData.congestion}

          </p>

        </div>

        {/* Distance */}

        <div className="bg-[#1e293b] p-6 rounded-2xl shadow-lg">

          <h2 className="text-xl font-semibold">

            Distance

          </h2>

          <p className="text-3xl font-bold mt-4">

            {trafficData.distance} km

          </p>

        </div>

        {/* Travel Time */}

        <div className="bg-[#1e293b] p-6 rounded-2xl shadow-lg">

          <h2 className="text-xl font-semibold">

            Travel Time

          </h2>

          <p className="text-3xl font-bold mt-4">

            {trafficData.exact_travel_time} min

          </p>

        </div>

        {/* Weather */}

        <div className="bg-[#1e293b] p-6 rounded-2xl shadow-lg">

          <h2 className="text-xl font-semibold">

            Weather

          </h2>

          <p className="text-3xl font-bold mt-4">

            🌦️ {trafficData.temperature}°C

          </p>

          <p className="mt-2 text-gray-300">

            {trafficData.weather_condition}

          </p>

        </div>

        {/* AI Prediction */}

        <div className="bg-[#1e293b] p-6 rounded-2xl shadow-lg">

          <h2 className="text-xl font-semibold">

            AI Predicted Time

          </h2>

          <p className="text-3xl font-bold mt-4">

            {trafficData.predicted_travel_time} min

          </p>

        </div>

      </div>

      {/* Map */}

      <div className="bg-[#1e293b] p-6 rounded-2xl shadow-lg">

        <h2 className="text-3xl font-bold mb-6">

          🗺️ Route Map

        </h2>

        <MapComponent

          startLat={trafficData.start_lat}

          startLon={trafficData.start_lon}

          endLat={trafficData.end_lat}

          endLon={trafficData.end_lon}

          congestion={trafficData.congestion}

        />

      </div>

    </div>

  );

}

export default App;