export type Role = 'CUSTOMER' | 'HOTEL_MANAGER' | 'ADMIN';

export interface User {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
  role: Role;
  enabled: boolean;
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  tokenType: string;
  expiresInMs: number;
  user: User;
}

export interface Hotel {
  id: number;
  name: string;
  city: string;
  state?: string;
  address: string;
  description?: string;
  starRating: number;
  averageRating: number;
  reviewCount: number;
  minPricePerNight: number;
  imageUrl?: string;
  galleryUrls: string[];
  amenities: string[];
  checkInTime: string;
  checkOutTime: string;
  phone?: string;
  email?: string;
  managerId: number;
  active: boolean;
  createdAt?: string;
}

export interface HotelFormPayload {
  name: string;
  city: string;
  state?: string;
  address: string;
  description?: string;
  starRating: number;
  minPricePerNight?: number;
  imageUrl?: string;
  galleryUrls?: string[];
  amenities?: string[];
  checkInTime?: string;
  checkOutTime?: string;
  phone?: string;
  email?: string;
}

export interface RoomCategory {
  id: number;
  hotelId: number;
  name: string;
  description?: string;
  pricePerNight: number;
  maxOccupancy: number;
  bedType?: string;
  areaSqFt?: number;
  amenities: string[];
  imageUrl?: string;
  active: boolean;
  totalRooms: number;
  availableRooms: number;
}

export type RoomStatus = 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE';

export interface Room {
  id: number;
  hotelId: number;
  categoryId: number;
  categoryName: string;
  pricePerNight: number;
  maxOccupancy: number;
  bedType?: string;
  roomNumber: string;
  floor?: number;
  status: RoomStatus;
}

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED';
export type PaymentStatus = 'UNPAID' | 'PAID' | 'REFUNDED';

export interface Booking {
  id: number;
  bookingReference: string;
  userId: number;
  guestName: string;
  guestEmail: string;
  guestPhone?: string;
  hotelId: number;
  hotelName: string;
  hotelCity?: string;
  roomId: number;
  roomNumber?: string;
  categoryId: number;
  categoryName: string;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  guests: number;
  pricePerNight: number;
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  specialRequests?: string;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  checkedInAt?: string;
  checkedOutAt?: string;
  createdAt?: string;
}

export type PaymentMethod = 'CARD' | 'UPI' | 'NET_BANKING' | 'WALLET';
export type PaymentTxStatus = 'COMPLETED' | 'FAILED' | 'REFUNDED';

export interface Payment {
  id: number;
  bookingId: number;
  bookingReference: string;
  userId: number;
  guestEmail: string;
  hotelName?: string;
  amount: number;
  currency: string;
  paymentMethod: PaymentMethod;
  transactionRef: string;
  invoiceNumber: string;
  status: PaymentTxStatus;
  paidAt: string;
  refundedAt?: string;
}

export interface Review {
  id: number;
  hotelId: number;
  bookingId?: number;
  userId: number;
  userName: string;
  rating: number;
  title?: string;
  comment: string;
  createdAt: string;
}

export interface RatingSummary {
  hotelId: number;
  averageRating: number;
  totalReviews: number;
  distribution: Record<number, number>;
}

export interface NotificationItem {
  id: number;
  userId: number;
  recipientEmail?: string;
  type: string;
  title: string;
  message: string;
  referenceId?: string;
  channel: string;
  isRead: boolean;
  createdAt: string;
}
