import type { BasemapKey } from "@/types";
import { useRef, useState } from "react";
import MapView from "./Map";

const MapPage = () => {
  const [basemap, setBasemap] = useState<BasemapKey>("esriImagery");
  const mapRef = useRef<L.Map | null>(null);

  return (
    <div className="overflow-hidden">
      <MapView
        basemap={basemap}
        onMapReady={async (m) => {
          mapRef.current = m;
          if (!window.L) {
            const leaflet = (await import("leaflet")).default;
            window.L = leaflet;
          }
        }}
      />
    </div>
  );
};

export default MapPage;
