import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Filter, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchRooms, setSortBy, setFilterType, setFilterFeatures, clearFilters } from '../../store/roomsSlice';
import RoomDetails from './RoomDetails';
import { Room } from '../../types';

export default function RoomList() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { filteredRooms, loading, error, sortBy, filterType, filterFeatures } = useAppSelector(state => state.rooms);
  const { isAuthenticated } = useAppSelector(state => state.auth);
  const [showFilters, setShowFilters] = useState(false);

  const allTypes = ['Single', 'Double', 'Suite'];
  const allFeatures = ['WiFi', 'TV', 'AC', 'Mini Bar', 'Jacuzzi', 'Balcony', 'Kitchen'];

  useEffect(() => {
    dispatch(fetchRooms());
  }, [dispatch]);

  const handleReserve = (room: Room) => {
    if (!isAuthenticated) {
      navigate('/signin');
      return;
    }
    navigate('/reserve', { state: { room } });
  };

  const handleSortChange = (sort: 'type' | 'price' | 'availability' | null) => {
    dispatch(setSortBy(sort));
  };

  const handleTypeFilter = (type: string) => {
    dispatch(setFilterType(filterType === type ? null : type));
  };

  const handleFeatureToggle = (feature: string) => {
    const newFeatures = filterFeatures.includes(feature)
      ? filterFeatures.filter(f => f !== feature)
      : [...filterFeatures, feature];
    dispatch(setFilterFeatures(newFeatures));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  const hasActiveFilters = sortBy || filterType || filterFeatures.length > 0;

  if (loading) {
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
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Available Rooms</h2>
        <button
          className="btn btn-outline-secondary d-flex align-items-center gap-2"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={18} />
          Filters {hasActiveFilters && <span className="badge bg-primary">{filterFeatures.length + (sortBy ? 1 : 0) + (filterType ? 1 : 0)}</span>}
        </button>
      </div>

      {showFilters && (
        <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">Filters & Sorting</h5>
              {hasActiveFilters && (
                <button
                  className="btn btn-sm btn-outline-danger d-flex align-items-center gap-1"
                  onClick={handleClearFilters}
                >
                  <X size={16} />
                  Clear All
                </button>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Sort By:</label>
              <div className="btn-group d-flex flex-wrap gap-2" role="group">
                <button
                  className={`btn ${sortBy === 'type' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => handleSortChange('type')}
                >
                  Room Type
                </button>
                <button
                  className={`btn ${sortBy === 'price' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => handleSortChange('price')}
                >
                  Price
                </button>
                <button
                  className={`btn ${sortBy === 'availability' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => handleSortChange('availability')}
                >
                  Availability
                </button>
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Room Type:</label>
              <div className="d-flex flex-wrap gap-2">
                {allTypes.map(type => (
                  <button
                    key={type}
                    className={`btn ${filterType === type ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => handleTypeFilter(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="form-label fw-bold">Features:</label>
              <div className="d-flex flex-wrap gap-2">
                {allFeatures.map(feature => (
                  <button
                    key={feature}
                    className={`btn btn-sm ${filterFeatures.includes(feature) ? 'btn-success' : 'btn-outline-success'}`}
                    onClick={() => handleFeatureToggle(feature)}
                  >
                    {feature}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="row g-4">
        {filteredRooms.length === 0 ? (
          <div className="col-12">
            <div className="alert alert-info" role="alert">
              No rooms found matching your criteria.
            </div>
          </div>
        ) : (
          filteredRooms.map((room) => (
            <div key={room.id} className="col-md-6 col-lg-4">
              <RoomDetails room={room} onReserve={handleReserve} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
