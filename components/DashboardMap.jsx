"use client";

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";

import useWeatherStore from "@/lib/store";

export default function DashboardMap() {

  const {
    activeParameter,
  } = useWeatherStore();

  const locations = [

    {
      name: "Dhaka",
      lat: 23.8103,
      lng: 90.4125,
      aqi: 142,
      flood: "Low",
      wind: "NE 12 km/h",
    },

    {
      name: "Chattogram",
      lat: 22.3569,
      lng: 91.7832,
      aqi: 96,
      flood: "Moderate",
      wind: "SE 8 km/h",
    },

    {
      name: "Khulna",
      lat: 22.8456,
      lng: 89.5403,
      aqi: 82,
      flood: "Low",
      wind: "W 6 km/h",
    },

    {
      name: "Rajshahi",
      lat: 24.3745,
      lng: 88.6042,
      aqi: 74,
      flood: "Minimal",
      wind: "NW 7 km/h",
    },

    {
      name: "Sylhet",
      lat: 24.8949,
      lng: 91.8687,
      aqi: 104,
      flood: "Elevated",
      wind: "E 10 km/h",
    },

  ];

  const getColor = (aqi) => {

    if (aqi <= 50) return "#10b981";
    if (aqi <= 100) return "#facc15";
    if (aqi <= 150) return "#fb923c";

    return "#ef4444";

  };

  return (

    <MapContainer
      center={[23.685, 90.3563]}
      zoom={7}
      scrollWheelZoom={true}
      className="w-full h-full z-0"
    >

      {/* MAP TILE */}
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* AQI POINTS */}
      {locations.map((location, index) => (

        <CircleMarker
          key={index}
          center={[location.lat, location.lng]}
          radius={
            activeParameter === "flood_risk"
            ?
            24
            :
            18
          }
          pathOptions={{
            color: getColor(location.aqi),
            fillColor: getColor(location.aqi),
            fillOpacity: 0.45,
            weight: 2,
          }}
        >

          <Popup>

            <div className="min-w-[180px]">

              <h3 className="font-black text-lg">

                {location.name}

              </h3>

              <div className="mt-3 space-y-2 text-sm">

                <div className="flex items-center justify-between gap-3">

                  <span className="font-semibold">

                    AQI

                  </span>

                  <span>

                    {location.aqi}

                  </span>

                </div>

                <div className="flex items-center justify-between gap-3">

                  <span className="font-semibold">

                    Flood Risk

                  </span>

                  <span>

                    {location.flood}

                  </span>

                </div>

                <div className="flex items-center justify-between gap-3">

                  <span className="font-semibold">

                    Wind

                  </span>

                  <span>

                    {location.wind}

                  </span>

                </div>

              </div>

            </div>

          </Popup>

        </CircleMarker>

      ))}

    </MapContainer>

  );

}