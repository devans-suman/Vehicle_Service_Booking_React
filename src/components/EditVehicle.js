import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import vehicleApi from '../services/vehicleApi';
import { updateVehicle } from '../services/vehicleService';


function EditVehicle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState({
    make: '',
    model: '',
    year: '',
    registrationNumber: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchVehicle() {
      try {
        const response = await vehicleApi.get(`/Vehicle/${id}`);
        setVehicle({
          make: response.data.make || '',
          model: response.data.model || '',
          year: response.data.year || '',
          registrationNumber: response.data.registrationNumber || ''
        });
        setLoading(false);
      } catch (error) {
        alert('Vehicle not found or access denied');
        navigate('/vehicles');
      }
    }
    fetchVehicle();
  }, [id, navigate]);

  const handleChange = (e) => {
    setVehicle({ ...vehicle, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateVehicle(id, vehicle);
      alert('Vehicle updated successfully');
      navigate('/vehicles');
    } catch {
      alert('Failed to update vehicle');
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p>Loading vehicle details...</p>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="edit-form shadow-sm p-4 rounded bg-white">
        <h4 className="mb-4 text-primary">Edit Vehicle</h4>
        <form onSubmit={handleUpdate}>
          <div className="mb-3">
            <label className="form-label">Make</label>
            <input
              type="text"
              name="make"
              className="form-control"
              value={vehicle.make}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Model</label>
            <input
              type="text"
              name="model"
              className="form-control"
              value={vehicle.model}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Year</label>
            <input
              type="number"
              name="year"
              className="form-control"
              value={vehicle.year}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Registration Number</label>
            <input
              type="text"
              name="registrationNumber"
              className="form-control"
              value={vehicle.registrationNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="d-flex justify-content-between">
            <button type="submit" className="btn btn-success">Update</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/vehicles')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditVehicle;
