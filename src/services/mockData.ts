import { Room, Reservation } from '../types';

export const mockRooms: Room[] = [
  {
    id: '1',
    room_number: '101',
    type: 'Single',
    price: 99.99,
    capacity: 1,
    features: ['WiFi', 'TV', 'AC'],
    is_available: true,
    image_url: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Cozy single room with modern amenities'
  },
  {
    id: '2',
    room_number: '102',
    type: 'Double',
    price: 149.99,
    capacity: 2,
    features: ['WiFi', 'TV', 'AC', 'Mini Bar'],
    is_available: true,
    image_url: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Spacious double room perfect for couples'
  },
  {
    id: '3',
    room_number: '103',
    type: 'Suite',
    price: 299.99,
    capacity: 4,
    features: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Jacuzzi', 'Balcony'],
    is_available: true,
    image_url: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Luxurious suite with stunning city views'
  },
  {
    id: '4',
    room_number: '201',
    type: 'Single',
    price: 89.99,
    capacity: 1,
    features: ['WiFi', 'TV'],
    is_available: true,
    image_url: 'https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Comfortable single room on the second floor'
  },
  {
    id: '5',
    room_number: '202',
    type: 'Double',
    price: 159.99,
    capacity: 2,
    features: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'],
    is_available: true,
    image_url: 'https://images.pexels.com/photos/262048/pexels-photo-262048.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Double room with private balcony'
  },
  {
    id: '6',
    room_number: '203',
    type: 'Suite',
    price: 349.99,
    capacity: 4,
    features: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Jacuzzi', 'Balcony', 'Kitchen'],
    is_available: true,
    image_url: 'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Premium suite with full kitchen and entertainment area'
  }
];

export const mockReservations: Reservation[] = [];
