import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import Navbar from './components/Navbar/Navbar';
import RoomList from './components/Rooms/RoomList';
import ReservationForm from './components/Reservations/ReservationForm';
import ReservationList from './components/Reservations/ReservationList';
import SignIn from './components/Auth/SignIn';
import PrivateRoute from './components/Auth/PrivateRoute';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="min-vh-100" style={{ paddingBottom: '2rem' }}>
          <Navbar />
          <Routes>
            <Route path="/" element={<RoomList />} />
            <Route path="/signin" element={<SignIn />} />
            <Route
              path="/reserve"
              element={
                <PrivateRoute>
                  <ReservationForm />
                </PrivateRoute>
              }
            />
            <Route
              path="/reservations"
              element={
                <PrivateRoute>
                  <ReservationList />
                </PrivateRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
