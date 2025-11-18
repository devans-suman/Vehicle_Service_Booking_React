
// src/components/ServiceCenterList.js
import React, { useEffect, useState } from 'react';
import { getAllServiceCenters } from '../services/serviceCenterService';

function ServiceCenterList() {
  const [centers, setCenters] = useState([]);

  useEffect(() => {
    getAllServiceCenters()
      .then(res => setCenters(res.data))
      .catch(() => alert('Failed to fetch service centers'));
  }, []);

  return (
    <div>
      <h3>Service Centers</h3>
      <ul>
        {centers.map(center => (
          <li key={center.serviceCenterId}>
            {center.name} - {center.location} ({center.contact})
          </li>
        ))}
      </ul>
    </div>
  );
}
export default ServiceCenterList;

