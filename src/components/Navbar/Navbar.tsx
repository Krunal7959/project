import { Link, useNavigate } from 'react-router-dom';
import { Hotel, LogOut } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { signOut } from '../../store/authSlice';

export default function Navbar() {
  const { isAuthenticated, user } = useAppSelector(state => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSignOut = () => {
    dispatch(signOut());
    navigate('/signin');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <Hotel className="me-2" size={28} />
          <span className="fw-bold">Hotel Managment</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <Link className="nav-link" to="/">Rooms</Link>
            </li>
            {isAuthenticated && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/reservations">My Reservations</Link>
                </li>
                <li className="nav-item ms-lg-3">
                  <span className="navbar-text text-light me-3">
                    Hello, {user?.name || user?.email}
                  </span>
                </li>
                <li className="nav-item">
                  <button
                    className="btn btn-outline-light btn-sm d-flex align-items-center"
                    onClick={handleSignOut}
                  >
                    <LogOut size={16} className="me-1" />
                    Sign Out
                  </button>
                </li>
              </>
            )}
            {!isAuthenticated && (
              <li className="nav-item">
                <Link className="btn btn-outline-light btn-sm" to="/signin">
                  Sign In
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
