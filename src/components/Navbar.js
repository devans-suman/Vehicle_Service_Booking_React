import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

function Navbar({ isAuthenticated, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem('role');
  const userNameEmail = localStorage.getItem('userName');

  // Format username for display
  let formattedName = '';
  if (userNameEmail) {
    const displayName = userNameEmail.split('@')[0];
    let cleanedName = displayName.replace(/[._-]/g, ' ');
    formattedName = cleanedName
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  const showHomeLink = location.pathname !== '/';

  const handleLogout = () => {
    localStorage.clear();
    onLogout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <Link className="navbar-brand" to="/">Vehicle Service Booking (VSB) </Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            {!isAuthenticated ? (
              <>
                {/* Show section links only on homepage */}
                {location.pathname === '/' && (
                  <>
                    <li className="nav-item">
                      <a className="nav-link" href="#services">Services</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="#about">About Us</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="#contact">Contact Us</a>
                    </li>
                  </>
                )}

                {showHomeLink && (
                  <li className="nav-item">
                    <Link className="nav-link" to="/">Home</Link>
                  </li>
                )}
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">Register</Link>
                </li>
              </>
            ) : (
              <>
                {/* Admin Navigation */}
                {role === 'Admin' && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/admin-dashboard">Admin Dashboard</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/vehicles">All Vehicles</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/admin-bookings">Manage Bookings</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/admin/invoices">Manage Invoices</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/create-invoice">Create Invoice</Link>
                    </li>
                    <li className="nav-item">
  <Link className="nav-link" to="/admin/update-invoice">Update Invoice</Link>
</li>

                  </>
                )}

                {/* User Navigation */}
                {role === 'User' && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/dashboard">Dashboard</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/vehicles">My Vehicles</Link>
                    </li>
                     <li className="nav-item">
                      <Link className="nav-link" to="/my-bookings">My Bookings</Link>
                    </li> 
                    <li className="nav-item">
                      <Link className="nav-link" to="/book-service">Book Service</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/add-vehicle">Register Vehicle</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/my-invoices">My Invoices</Link>
                    </li>
                  </>
                )}

                {/* Common Authenticated Links */}
                <li className="nav-item">
                  <Link className="nav-link" to="/edit-profile">Edit Profile</Link>
                </li>
                <span className="navbar-text text-light me-3">
                  Hello, <strong>{formattedName}</strong>
                </span>
                <li className="nav-item">
                  <button className="btn btn-danger btn-sm" onClick={handleLogout}>Logout</button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;


