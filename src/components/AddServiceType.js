import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addServiceType } from '../services/serviceCenterService';

function AddServiceType() {
  const [formData, setFormData] = useState({ description: '', price: '' });
  const navigate = useNavigate();

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await addServiceType(formData);
      alert('✅ Service type added successfully!');
      navigate('/service-types');
    } catch {
      alert('❌ Failed to add service type. Please try again.');
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm">
        <div className="card-header bg-secondary text-white">
          <h4 className="mb-0">Add New Service Type</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="description" className="form-label">Service Description</label>
              <input
                type="text"
                className="form-control"
                id="description"
                name="description"
                placeholder="Enter service description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="price" className="form-label">Price (₹)</label>
              <input
                type="number"
                className="form-control"
                id="price"
                name="price"
                placeholder="Enter price"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">Add Service Type</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddServiceType;




