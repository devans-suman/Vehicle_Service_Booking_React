import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addMechanic } from '../services/serviceCenterService';

function AddMechanic() {
  const [formData, setFormData] = useState({ name: '', expertise: '', serviceCenterId: '' });
  const navigate = useNavigate();

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await addMechanic(formData);
      alert('✅ Mechanic added successfully!');
      navigate('/mechanics');
    } catch {
      alert('❌ Failed to add mechanic. Please try again.');
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm">
        <div className="card-header bg-info text-white">
          <h4 className="mb-0">Add New Mechanic</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Mechanic Name</label>
              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                placeholder="Enter mechanic's name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="expertise" className="form-label">Expertise</label>
              <input
                type="text"
                className="form-control"
                id="expertise"
                name="expertise"
                placeholder="Enter area of expertise"
                value={formData.expertise}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="serviceCenterId" className="form-label">Service Center ID</label>
              <input
                type="number"
                className="form-control"
                id="serviceCenterId"
                name="serviceCenterId"
                placeholder="Enter service center ID"
                value={formData.serviceCenterId}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-info w-100">Add Mechanic</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddMechanic;


