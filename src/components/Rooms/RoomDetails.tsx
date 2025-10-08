import { Wifi, Tv, Wind, Coffee, Bath, Home, Check } from 'lucide-react';
import { Room } from '../../types';

interface RoomDetailsProps {
  room: Room;
  onReserve?: (room: Room) => void;
}

const featureIcons: Record<string, React.ReactNode> = {
  'WiFi': <Wifi size={16} />,
  'TV': <Tv size={16} />,
  'AC': <Wind size={16} />,
  'Mini Bar': <Coffee size={16} />,
  'Jacuzzi': <Bath size={16} />,
  'Balcony': <Home size={16} />,
  'Kitchen': <Home size={16} />
};

export default function RoomDetails({ room, onReserve }: RoomDetailsProps) {
  return (
    <div className="card h-100 shadow-sm hover-shadow transition">
      <img
        src={room.image_url}
        className="card-img-top"
        alt={`Room ${room.room_number}`}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title mb-0">Room {room.room_number}</h5>
          <span className={`badge ${room.is_available ? 'bg-success' : 'bg-danger'}`}>
            {room.is_available ? 'Available' : 'Occupied'}
          </span>
        </div>
        <p className="text-muted mb-2">{room.type} - {room.capacity} Guest(s)</p>
        <p className="card-text text-muted small mb-3">{room.description}</p>

        <div className="mb-3">
          <h6 className="mb-2">Features:</h6>
          <div className="d-flex flex-wrap gap-2">
            {room.features.map((feature) => (
              <span key={feature} className="badge bg-light text-dark border d-flex align-items-center gap-1">
                {featureIcons[feature] || <Check size={16} />}
                {feature}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center">
            <h4 className="mb-0 text-primary">${room.price.toFixed(2)}/night</h4>
            {onReserve && room.is_available && (
              <button
                className="btn btn-primary"
                onClick={() => onReserve(room)}
              >
                Reserve
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
