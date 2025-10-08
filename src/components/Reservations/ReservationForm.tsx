import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { makeReservation } from '../../store/reservationsSlice';
import { updateRoomAvailability } from '../../store/roomsSlice';
import { Room } from '../../types';

export default function ReservationForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.auth);
  const { loading } = useAppSelector(state => state.reservations);

  const room = location.state?.room as Room | undefined;

  const [formData, setFormData] = useState({
    guest_name: user?.name || '',
    guest_email: user?.email || '',
    guest_phone: '',
    check_in: '',
    check_out: ''
  });

  const [nights, setNights] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    if (!room) {
      navigate('/');
    }
  }, [room, navigate]);

  useEffect(() => {
    if (formData.check_in && formData.check_out) {
      const checkIn = new Date(formData.check_in);
      const checkOut = new Date(formData.check_out);
      const diffTime = checkOut.getTime() - checkIn.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays > 0 && room) {
        setNights(diffDays);
        setTotalPrice(diffDays * room.price);
      } else {
        setNights(0);
        setTotalPrice(0);
      }
    }
  }, [formData.check_in, formData.check_out, room]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!room || !user) return;

    if (nights <= 0) {
      alert('Please select valid check-in and check-out dates');
      return;
    }

    try {
      await dispatch(makeReservation({
        room_id: room.id,
        user_id: user.id,
        guest_name: formData.guest_name,
        guest_email: formData.guest_email,
        guest_phone: formData.guest_phone,
        check_in: formData.check_in,
        check_out: formData.check_out,
        status: 'confirmed',
        total_price: totalPrice
      })).unwrap();

      dispatch(updateRoomAvailability({ roomId: room.id, isAvailable: false }));

      alert('Reservation created successfully!');
      navigate('/reservations');
    } catch (error) {
      alert('Failed to create reservation. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!room) return null;

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow">
            <div className="card-body p-4">
              <h2 className="mb-4">Make a Reservation</h2>

              <div className="card mb-4 bg-light">
                <div className="card-body">
                  <div className="row align-items-center">
                    <div className="col-md-3">
                      <img
                        src={room.image_url}
                        alt={`Room ${room.room_number}`}
                        className="img-fluid rounded"
                      />
                    </div>
                    <div className="col-md-9">
                      <h4>Room {room.room_number}</h4>
                      <p className="mb-1 text-muted">{room.type} - {room.capacity} Guest(s)</p>
                      <p className="mb-0 text-muted">{room.description}</p>
                      <h5 className="mt-2 text-primary">${room.price.toFixed(2)}/night</h5>
                    </div>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="guest_name" className="form-label">Guest Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      id="guest_name"
                      name="guest_name"
                      value={formData.guest_name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="guest_phone" className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      className="form-control"
                      id="guest_phone"
                      name="guest_phone"
                      value={formData.guest_phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="guest_email" className="form-label">Email Address *</label>
                    <input
                      type="email"
                      className="form-control"
                      id="guest_email"
                      name="guest_email"
                      value={formData.guest_email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="check_in" className="form-label">
                      <Calendar size={18} className="me-1" />
                      Check-in Date *
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      id="check_in"
                      name="check_in"
                      value={formData.check_in}
                      onChange={handleChange}
                      min={today}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="check_out" className="form-label">
                      <Calendar size={18} className="me-1" />
                      Check-out Date *
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      id="check_out"
                      name="check_out"
                      value={formData.check_out}
                      onChange={handleChange}
                      min={formData.check_in || today}
                      required
                    />
                  </div>
                </div>

                {nights > 0 && (
                  <div className="alert alert-info mt-4">
                    <div className="d-flex justify-content-between align-items-center">
                      <span>
                        <strong>{nights}</strong> night(s) × <strong>${room.price.toFixed(2)}</strong>
                      </span>
                      <h4 className="mb-0">Total: ${totalPrice.toFixed(2)}</h4>
                    </div>
                  </div>
                )}

                <div className="d-flex gap-2 mt-4">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate('/')}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary flex-grow-1"
                    disabled={loading || nights <= 0}
                  >
                    {loading ? 'Processing...' : 'Confirm Reservation'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
