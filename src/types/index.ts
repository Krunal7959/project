export interface Room {
  id: string;
  room_number: string;
  type: string;
  price: number;
  capacity: number;
  features: string[];
  is_available: boolean;
  image_url: string;
  description: string;
}

export interface Reservation {
  id: string;
  room_id: string;
  user_id: string;
  guest_name: string;
  guest_email: string;
  guest_phone: string;
  check_in: string;
  check_out: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  total_price: number;
  room?: Room;
}

export interface User {
  id: string;
  email: string;
  name?: string;
}
