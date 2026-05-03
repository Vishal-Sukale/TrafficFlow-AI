import {

  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline

} from "react-leaflet";

function MapComponent({

  startLat,
  startLon,
  endLat,
  endLon,
  congestion

}) {

  // Traffic Color

  let routeColor = "green";

  if (congestion === "Medium") {

    routeColor = "yellow";

  }

  else if (congestion === "Heavy") {

    routeColor = "red";

  }

  // Route Coordinates

  const positions = [

    [startLat, startLon],

    [endLat, endLon]

  ];

  return (

    <MapContainer
      center={[startLat, startLon]}
      zoom={11}
      style={{

        height: "500px",

        width: "100%",

        borderRadius: "20px"

      }}
    >

      {/* Map Layer */}

      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Start Marker */}

      <Marker position={[startLat, startLon]}>

        <Popup>

          🚦 Start Location

        </Popup>

      </Marker>

      {/* End Marker */}

      <Marker position={[endLat, endLon]}>

        <Popup>

          📍 Destination

        </Popup>

      </Marker>

      {/* Route */}

      <Polyline
        positions={positions}
        pathOptions={{

          color: routeColor,

          weight: 8

        }}
      />

    </MapContainer>
  )
}

export default MapComponent