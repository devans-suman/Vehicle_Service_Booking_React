import React, { useEffect, useState, useCallback } from 'react';
import api from '../services/api';
import { getVehiclesByUser } from '../services/vehicleService';
import '../styling/UserDashboard.css';

import bookingApi from '../services/bookingApi';

import { useNavigate } from 'react-router-dom';
import { deleteVehicle } from '../services/vehicleService';


function UserDashboard() {

  const [user, setUser] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [editingBooking, setEditingBooking] = useState(null);
  const [bookingForm, setBookingForm] = useState({ date: '', timeSlot: '' });

  const userId = localStorage.getItem('userId');
  const token = localStorage.getItem('token');

  const fetchVehicles = useCallback(() => {
    if (userId) {
      getVehiclesByUser(userId)
        .then(res => setVehicles(res.data))
        .catch(() => alert('Failed to fetch vehicles'));
    }
  }, [userId]);
  
const handleDelete = async (id) => {
  if (window.confirm('Are you sure you want to delete this vehicle?')) {
    try {
      await deleteVehicle(id);
      setVehicles(vehicles.filter(v => v.vehicleId !== id));
    } catch {
      alert('Failed to delete vehicle');
    }
  }
};


  const fetchBookings = async () => {
    try {
      const res = await bookingApi.get('/booking/user');
      setBookings(res.data);
    } catch (err) {
      console.error('Error fetching bookings:', err);
    }
  };

  useEffect(() => {
    api.get('/User/me', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(response => setUser(response.data))
      .catch(() => alert('Unauthorized'));

    fetchVehicles();
    fetchBookings();
  }, [fetchVehicles, token]);

  // --- Booking Handlers (Preserved Functionality) ---

  const handleBookingEdit = (booking) => {
    setEditingBooking(booking.bookingId);
    setBookingForm({
      date: booking.date.split('T')[0],
      timeSlot: booking.timeSlot
    });
  };

  const handleBookingChange = (e) => {
    setBookingForm({ ...bookingForm, [e.target.name]: e.target.value });
  };

  const handleBookingUpdate = async (e) => {
    e.preventDefault();
    try {
      const original = bookings.find(b => b.bookingId === editingBooking);
      const payload = {
        date: new Date(bookingForm.date).toISOString(),
        timeSlot: bookingForm.timeSlot,
        serviceTypeId: original.serviceTypeId
      };

      await bookingApi.put(`/Booking/${editingBooking}`, payload);
      alert('Booking updated!');
      setEditingBooking(null);
      fetchBookings();
    } catch (err) {
      alert('Update failed.');
      console.error(err);
    }
  };

  const handleBookingCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await bookingApi.delete(`/booking/${id}`);
      alert('Booking cancelled!');
      fetchBookings();
    } catch (err) {
      alert('Cancel failed.');
    }
  };
  // --- End Booking Handlers ---

  return (
    <div className="dashboard-wrapper container mt-5">
      {/* Header */}
      <div className="dashboard-header text-center mb-5">
        <h2 className="fw-bold">👤 Welcome to VSB</h2>
        <p className="text-muted">Manage your profile and vehicles with ease</p>
      </div>


      {/* User Info */}
      {user ? (
        <div className="card user-card p-4 shadow-sm mb-4">
          <div className="d-flex align-items-center mb-3">
            <div className="user-avatar me-3">👩‍💼</div>
            <h4 className="mb-0">User Information</h4>
          </div>
          <div className="row">
            <div className="col-md-4"><strong>Name:</strong> {user.name}</div>
            <div className="col-md-4"><strong>Email:</strong> {user.email}</div>
            <div className="col-md-4"><strong>Phone:</strong> {user.phone}</div>
          </div>
        </div>
      ) : (
        <p className="text-muted">Loading user info...</p>
      )}
<section className="mt-4">
  <h4 className="mb-3">🚗 My Vehicles</h4>
  {vehicles.length > 0 ? (
    <div className="table-responsive shadow-sm rounded">
      <table className="table table-bordered table-hover align-middle vehicle-table">
        <thead className="table-light">
          <tr>
            <th>Make</th>
            <th>Model</th>
            <th>Registration</th>
            <th>Actions</th> 
          </tr>
        </thead>
        <tbody>
          {vehicles.map(v => (
            <tr key={v.vehicleId}>
              <td>{v.make}</td>
              <td>{v.model}</td>
              <td>
                <span className="badge bg-primary">{v.registrationNumber}</span>
              </td>
              <td>
                {/* Edit Button */}
                <button
                  className="btn btn-primary btn-sm me-2"
                  onClick={() => navigate(`/edit-vehicle/${v.vehicleId}`)}
                >
                  Edit
                </button>
                {/* Delete Button */}
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(v.vehicleId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ) : (
    <p className="text-muted">No vehicles found. Add one to get started!</p>
  )}
</section>

      {/* Booking Section */}
      <section className="mt-5">
        <h4 className="mb-3">📅 My Bookings</h4>
        {bookings.length > 0 ? (
          <div className="table-responsive shadow-sm rounded">
            <table className="table table-bordered table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Vehicle</th>
                  <th>Date</th>
                  <th>Time Slot</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b.bookingId}>
                    <td>{vehicles.find(v => v.vehicleId === b.vehicleId)?.make || '—'}</td>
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
                      {b.status !== 'Cancelled' && (
                        <>
                          <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleBookingEdit(b)}>Reschedule</button>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => handleBookingCancel(b.bookingId)}>Cancel</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-muted">No bookings found.</p>
        )}

        {/* In-Dashboard Booking Edit  Form */}
        {editingBooking && (
          <form onSubmit={handleBookingUpdate} className="edit-form mt-4 p-4 border rounded shadow-sm bg-light">
            <h5 className="mb-3">🔄 Reschedule Booking</h5>
            <div className="form-floating mb-3">
              <input type="date" name="date" className="form-control" id="bookingDate" value={bookingForm.date} onChange={handleBookingChange} required />
              <label htmlFor="bookingDate">Date</label>
            </div>
            <div className="form-floating mb-3">
              <select name="timeSlot" className="form-select" id="bookingSlot" value={bookingForm.timeSlot} onChange={handleBookingChange} required>
                <option value="">Select Time Slot</option>
                <option value="09:00 AM - 11:00 AM">09:00 AM - 11:00 AM</option>
                <option value="11:00 AM - 01:00 PM">11:00 AM - 01:00 PM</option>
                <option value="02:00 PM - 04:00 PM">02:00 PM - 04:00 PM</option>
                <option value="04:00 PM - 06:00 PM">04:00 PM - 06:00 PM</option>
              </select>
              <label htmlFor="bookingSlot">Time Slot</label>
            </div>
            <div className="d-flex justify-content-end">
              <button type="submit" className="btn btn-success me-2">✅ Update</button>
              <button type="button" className="btn btn-secondary" onClick={() => setEditingBooking(null)}>❌ Cancel</button>
            </div>
          </form>
        )}
      </section>


    </div>
  );
}

export default UserDashboard;