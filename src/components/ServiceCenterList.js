

// src/components/ServiceCenterList.js
import React, { useEffect, useState } from 'react';
import { getAllServiceCenters, deleteServiceCenter } from '../services/serviceCenterService';
import { useNavigate } from 'react-router-dom';

function ServiceCenterList() {
  const [centers, setCenters] = useState([]);
  const role = localStorage.getItem('role');
  const navigate = useNavigate();

  useEffect(() => {
    getAllServiceCenters()
      .then(res => setCenters(res.data))
      .catch(() => alert('Failed to fetch service centers'));
  }, []);

  const handleDelete = async id => {
    if (window.confirm('Delete this service center?')) {
      try {
        await deleteServiceCenter(id);
        setCenters(centers.filter(c => c.serviceCenterId !== id));
      } catch {
        alert('Failed to delete');
      }
    }
  };

  return (
    <div>
      <h3>Service Centers</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Location</th><th>Contact</th>{role === 'Admin' && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {centers.map(center => (
            <tr key={center.serviceCenterId}>
              <td>{center.name}</td>
              <td>{center.location}</td>
              <td>{center.contact}</td>
              {role === 'Admin' && (
                <td>
                  <button onClick={() => navigate(`/edit-service-center/${center.serviceCenterId}`)}>Edit</button>
                  <button onClick={() => handleDelete(center.serviceCenterId)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default ServiceCenterList;