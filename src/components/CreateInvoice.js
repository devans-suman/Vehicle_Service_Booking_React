import React, { useState } from 'react';
import invoiceApi from '../services/invoiceApi';

const CreateInvoice = () => {
  const [bookingId, setBookingId] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('Pending');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await invoiceApi.post('/Invoice', {
        bookingId,
        paymentStatus
      });
      alert(`✅ Invoice created successfully! Invoice ID: ${response.data.invoiceId}`);
    } catch (error) {
      console.error(error);
      alert('❌ Failed to create invoice. Please try again.');
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm">
        <div className="card-header bg-dark text-white">
          <h4 className="mb-0">Create Invoice</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="bookingId" className="form-label">Booking ID</label>
              <input
                type="number"
                className="form-control"
                id="bookingId"
                placeholder="Enter booking ID"
                value={bookingId}
                onChange={(e) => setBookingId(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="paymentStatus" className="form-label">Payment Status</label>
              <select
                className="form-select"
                id="paymentStatus"
                value={paymentStatus}
                onChange={(e) => setPaymentStatus(e.target.value)}
              >
                <option value="Pending">Pending</option>
                <option value="Paid">Paid</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-100">Generate Invoice</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateInvoice;


