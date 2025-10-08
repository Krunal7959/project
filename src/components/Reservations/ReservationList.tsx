import { useEffect, useState } from 'react';
import { Calendar, CreditCard as Edit2, Trash2, X, Check } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchReservations, updateReservation, cancelReservation } from '../../store/reservationsSlice';
import { updateRoomAvailability } from '../../store/roomsSlice';
import { Reservation } from '../../types';

export default function ReservationList() {
  const dispatch = useAppDispatch();
  const { reservations, loading, error } = useAppSelector(state => state.reservations);
  const { user } = useAppSelector(state => state.auth);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState({
    guest_name: '',
    guest_email: '',
    guest_phone: '',
    check_in: '',
    check_out: ''
  });

  useEffect(() => {
    dispatch(fetchReservations());
  }, [dispatch]);

  const userReservations = reservations.filter(res => res.user_id === user?.id);

  const handleEdit = (reservation: Reservation) => {
    setEditingId(reservation.id);
    setEditFormData({
      guest_name: reservation.guest_name,
      guest_email: reservation.guest_email,
      guest_phone: reservation.guest_phone,
      check_in: reservation.check_in,
      check_out: reservation.check_out
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditFormData({
      guest_name: '',
      guest_email: '',
      guest_phone: '',
      check_in: '',
      check_out: ''
    });
  };

  const handleSaveEdit = async (reservation: Reservation) => {
    try {
      const checkIn = new Date(editFormData.check_in);
      const checkOut = new Date(editFormData.check_out);
      const diffTime = checkOut.getTime() - checkIn.getTime();
      const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (nights <= 0) {
        alert('Check-out date must be after check-in date');
        return;
      }

      const total_price = nights * (reservation.room?.price || 0);

      await dispatch(updateReservation({
        id: reservation.id,
        updates: {
          ...editFormData,
          total_price
        }
      })).unwrap();

      setEditingId(null);
      alert('Reservation updated successfully!');
    } catch (error) {
      alert('Failed to update reservation. Please try again.');
    }
  };

  const handleCancel = async (reservation: Reservation) => {
    if (!window.confirm('Are you sure you want to cancel this reservation?')) {
      return;
    }

    try {
      await dispatch(cancelReservation(reservation.id)).unwrap();
      dispatch(updateRoomAvailability({ roomId: reservation.room_id, isAvailable: true }));
      alert('Reservation cancelled successfully!');
    } catch (error) {
      alert('Failed to cancel reservation. Please try again.');
    }
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditFormData({
      ...editFormData,
      [e.target.name]: e.target.value
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const calculateNights = (checkIn: string, checkOut: string) => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = end.getTime() - start.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  if (loading && reservations.length === 0) {
    return (
      <div className="container mt-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Reservations</h2>

      {userReservations.length === 0 ? (
        <div className="alert alert-info" role="alert">
          You don't have any reservations yet. Browse our available rooms and make your first booking!
        </div>
      ) : (
        <div className="row g-4">
          {userReservations.map((reservation) => (
            <div key={reservation.id} className="col-lg-6">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  {editingId === reservation.id ? (
                    <div>
                      <h5 className="card-title mb-3">Edit Reservation</h5>
                      <form>
                        <div className="mb-3">
                          <label className="form-label">Guest Name</label>
                          <input
                            type="text"
                            className="form-control"
                            name="guest_name"
                            value={editFormData.guest_name}
                            onChange={handleEditChange}
                          />
                        </div>
                        <div className="mb-3">
                          <label className="form-label">Email</label>
                          <input
                            type="email"
                            className="form-control"
                            name="guest_email"
                            value={editFormData.guest_email}
                            onChange={handleEditChange}
                          />
                        </div>
                        <div className="mb-3">
                          <label className="form-label">Phone</label>
                          <input
                            type="tel"
                            className="form-control"
                            name="guest_phone"
                            value={editFormData.guest_phone}
                            onChange={handleEditChange}
                          />
                        </div>
                        <div className="row mb-3">
                          <div className="col-6">
                            <label className="form-label">Check-in</label>
                            <input
                              type="date"
                              className="form-control"
                              name="check_in"
                              value={editFormData.check_in}
                              onChange={handleEditChange}
                            />
                          </div>
                          <div className="col-6">
                            <label className="form-label">Check-out</label>
                            <input
                              type="date"
                              className="form-control"
                              name="check_out"
                              value={editFormData.check_out}
                              onChange={handleEditChange}
                            />
                          </div>
                        </div>
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-success flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                            onClick={() => handleSaveEdit(reservation)}
                          >
                            <Check size={18} />
                            Save
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                            onClick={handleCancelEdit}
                          >
                            <X size={18} />
                            Cancel
                          </button>
                        </div>
                      </form>
                    </div>
                  ) : (
                    <div>
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h5 className="card-title mb-1">
                            Room {reservation.room?.room_number}
                          </h5>
                          <span className={`badge ${reservation.status === 'confirmed' ? 'bg-success' : reservation.status === 'pending' ? 'bg-warning' : 'bg-danger'}`}>
                            {reservation.status}
                          </span>
                        </div>
                        {reservation.room && (
                          <img
                            src={reservation.room.image_url}
                            alt={`Room ${reservation.room.room_number}`}
                            className="rounded"
                            style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                          />
                        )}
                      </div>

                      <div className="mb-3">
                        <p className="mb-1 text-muted">
                          <strong>Guest:</strong> {reservation.guest_name}
                        </p>
                        <p className="mb-1 text-muted">
                          <strong>Email:</strong> {reservation.guest_email}
                        </p>
                        <p className="mb-3 text-muted">
                          <strong>Phone:</strong> {reservation.guest_phone}
                        </p>

                        <div className="d-flex align-items-center gap-2 mb-2">
                          <Calendar size={18} className="text-primary" />
                          <span>
                            <strong>Check-in:</strong> {formatDate(reservation.check_in)}
                          </span>
                        </div>
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <Calendar size={18} className="text-primary" />
                          <span>
                            <strong>Check-out:</strong> {formatDate(reservation.check_out)}
                          </span>
                        </div>
                        <p className="mb-2">
                          <strong>Nights:</strong> {calculateNights(reservation.check_in, reservation.check_out)}
                        </p>
                      </div>

                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="mb-0 text-primary">
                          Total: ${reservation.total_price.toFixed(2)}
                        </h5>
                      </div>

                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-outline-primary flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                          onClick={() => handleEdit(reservation)}
                        >
                          <Edit2 size={18} />
                          Edit
                        </button>
                        <button
                          className="btn btn-outline-danger flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                          onClick={() => handleCancel(reservation)}
                        >
                          <Trash2 size={18} />
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
