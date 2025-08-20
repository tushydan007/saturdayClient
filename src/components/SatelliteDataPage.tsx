import React, { useState, useEffect } from "react";
import axios from "axios";

interface DataItem {
  id: number;
  name: string;
  data: string;
}

const SatelliteDataPage: React.FC = () => {
  const [data, setData] = useState<DataItem[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          "http://localhost:8000/api/satellite/",
          {
            headers: { Authorization: `Token ${token}` },
          }
        );
        setData(response.data);
      } catch (error) {
        console.error("Failed to fetch data", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl mb-4">Satellite Data</h2>
      <ul className="list-disc">
        {data.map((item) => (
          <li key={item.id} className="mb-2">
            <strong>{item.name}:</strong> {item.data}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SatelliteDataPage;
