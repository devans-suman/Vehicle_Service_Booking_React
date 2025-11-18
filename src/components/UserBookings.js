

import React, { useEffect, useState } from 'react';
import bookingApi from '../services/bookingApi';
import { getVehiclesByUser } from '../services/vehicleService';
import { getAllServiceCenters, getAllServiceTypes } from '../services/serviceCenterService';
 
const UserBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [editingBooking, setEditingBooking] = useState(null);
  const [formData, setFormData] = useState({ date: '', timeSlot: '' });
const [serviceCenters, setServiceCenters] = useState([]);
const [serviceTypes, setServiceTypes] = useState([]);
  const userId = localStorage.getItem('userId');
 
  useEffect(() => {
    fetchBookings();
    fetchVehicles();
    getAllServiceCenters().then(res => setServiceCenters(res.data));
  getAllServiceTypes().then(res => setServiceTypes(res.data));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
 
 
  const fetchBookings = async () => {
    try {
      const res = await bookingApi.get('/booking/user');
      setBookings(res.data);
    } catch (err) {
      console.error('Error fetching bookings:', err);
    }
  };
 
  const fetchVehicles = async () => {
    try {
      const res = await getVehiclesByUser(userId);
      setVehicles(res.data);
    } catch (err) {
      console.error('Error fetching vehicles:', err);
    }
  };
 
const getServiceCenterName = (id) => {
  const center = serviceCenters.find(sc => sc.serviceCenterId === id);
  return center ? `${center.name}, ${center.location}` : '—';
};
 
const getServiceTypeDescription = (id) => {
  const type = serviceTypes.find(st => st.serviceTypeId === id);
  return type ? type.description : '—';
};
 
 
  const getVehicleName = (vehicleId) => {
    const vehicle = vehicles.find(v => v.vehicleId === vehicleId);
    return vehicle ? `${vehicle.make} ${vehicle.model}` : '—';
  };
 
  const handleEditClick = (booking) => {
    setEditingBooking(booking.bookingId);
    setFormData({
      date: booking.date.split('T')[0],
      timeSlot: booking.timeSlot
    });
  };
 
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
 
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const originalBooking = bookings.find(b => b.bookingId === editingBooking);
      const payload = {
        bookingId: originalBooking.bookingId,
        userId: originalBooking.userId,
        vehicleId: originalBooking.vehicleId,
        serviceCenterId: originalBooking.serviceCenterId,
        serviceTypeId: originalBooking.serviceTypeId,
        date: formData.date,
        timeSlot: formData.timeSlot,
        status: "Pending"
      };
 
      await bookingApi.put(`/Booking/${editingBooking}`, payload, {
        headers: { 'Content-Type': 'application/json' }
      });
 
      alert('Booking updated successfully!');
      setEditingBooking(null);
      fetchBookings();
    } catch (err) {
      console.error('Update failed:', err);
      alert('Failed to update booking.');
    }
  };
 
  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await bookingApi.delete(`/booking/${id}`);
      alert('Booking canceled successfully!');
      fetchBookings();
    } catch (err) {
      console.error('Cancel failed:', err);
      alert('Failed to cancel booking.');
    }
  };
 
  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center fw-bold">📅 Your Bookings</h2>
 
      {bookings.length > 0 ? (
        <div className="table-responsive shadow-sm rounded">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-light">
             <tr>
  <th>Vehicle</th>
  <th>Service Center</th> 
  <th>Service Type</th>   
  <th>Service Date</th>
  <th>Time Slot</th>
  <th>Status</th>
  <th>Actions</th>
</tr>
 
            </thead>
        <tbody>
  {bookings.map(b => (
    <tr key={b.bookingId}>
      <td>{getVehicleName(b.vehicleId)}</td>
      <td>{getServiceCenterName(b.serviceCenterId)}</td> 
      <td>{getServiceTypeDescription(b.serviceTypeId)}</td>
      <td>{new Date(b.date).toLocaleDateString()}</td>
      <td>{b.timeSlot}</td>
      <td className={
        b.status === 'Accepted' ? 'text-success fw-semibold' :
        b.status === 'Rejected' ? 'text-danger fw-semibold' :
        b.status === 'Canceled' ? 'text-muted' :
        'text-warning fw-semibold'
      }>
        {b.status}
      </td>
      <td>
        {b.status !== 'Canceled' && (
          <>
            <button
              className="btn btn-sm btn-outline-primary me-2"
              onClick={() => handleEditClick(b)}
            >
              Reschedule
            </button>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => handleCancel(b.bookingId)}
            >
              Cancel
            </button>
          </>
        )}
      </td>
    </tr>
  ))}
</tbody>
 
          </table>
        </div>
      ) : (
        <p className="text-muted text-center">No bookings found.</p>
      )}
 
      {editingBooking && (
        <form onSubmit={handleUpdate} className="mt-5 p-4 border rounded shadow-sm bg-light">
          <h4 className="mb-3">🔄 Reschedule Booking</h4>
          <div className="mb-3">
            <label className="form-label">Date</label>
            <input
              type="date"
              name="date"
              className="form-control"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Time Slot</label>
            <select
              name="timeSlot"
              className="form-select"
              value={formData.timeSlot}
              onChange={handleChange}
              required
            >
              <option value="">Select Time Slot</option>
              <option value="09:00 AM - 11:00 AM">09:00 AM - 11:00 AM</option>
              <option value="11:00 AM - 01:00 PM">11:00 AM - 01:00 PM</option>
              <option value="02:00 PM - 04:00 PM">02:00 PM - 04:00 PM</option>
              <option value="04:00 PM - 06:00 PM">04:00 PM - 06:00 PM</option>
            </select>
          </div>
          <button type="submit" className="btn btn-success">Update Booking</button>
        </form>
      )}
    </div>
  );
};
 
export default UserBookings;