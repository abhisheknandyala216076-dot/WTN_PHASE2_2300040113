import { apiClient } from './client';
import type {
  AuthResponse,
  Booking,
  Hotel,
  HotelFormPayload,
  NotificationItem,
  Payment,
  PaymentMethod,
  RatingSummary,
  Review,
  Role,
  Room,
  RoomCategory,
  RoomStatus,
  User,
} from '../types';

export const authApi = {
  login: (email: string, password: string) =>
    apiClient.post<AuthResponse>('/auth/login', { email, password }).then((r) => r.data),
  register: (payload: {
    fullName: string;
    email: string;
    password: string;
    phone?: string;
    role?: Role;
  }) => apiClient.post<AuthResponse>('/auth/register', payload).then((r) => r.data),
};

export const userApi = {
  me: () => apiClient.get<User>('/users/me').then((r) => r.data),
  updateMe: (payload: { fullName: string; phone?: string }) =>
    apiClient.put<User>('/users/me', payload).then((r) => r.data),
  listAll: () => apiClient.get<User[]>('/users').then((r) => r.data),
  updateRole: (id: number, role: Role) =>
    apiClient.patch<User>(`/users/${id}/role`, { role }).then((r) => r.data),
  updateStatus: (id: number, enabled: boolean) =>
    apiClient.patch<User>(`/users/${id}/status`, { enabled }).then((r) => r.data),
};

export const hotelApi = {
  search: (params?: {
    city?: string;
    q?: string;
    minStars?: number;
    amenity?: string;
    maxPrice?: number;
    sortBy?: string;
  }) => apiClient.get<Hotel[]>('/hotels', { params }).then((r) => r.data),
  cities: () => apiClient.get<string[]>('/hotels/cities').then((r) => r.data),
  getById: (id: number) => apiClient.get<Hotel>(`/hotels/${id}`).then((r) => r.data),
  myHotels: () => apiClient.get<Hotel[]>('/hotels/my').then((r) => r.data),
  create: (payload: HotelFormPayload) => apiClient.post<Hotel>('/hotels', payload).then((r) => r.data),
  update: (id: number, payload: HotelFormPayload) =>
    apiClient.put<Hotel>(`/hotels/${id}`, payload).then((r) => r.data),
  remove: (id: number) => apiClient.delete(`/hotels/${id}`).then((r) => r.data),
};

export const roomCategoryApi = {
  byHotel: (hotelId: number) =>
    apiClient.get<RoomCategory[]>(`/room-categories/hotel/${hotelId}`).then((r) => r.data),
  create: (payload: {
    hotelId: number;
    name: string;
    description?: string;
    pricePerNight: number;
    maxOccupancy: number;
    bedType?: string;
    areaSqFt?: number;
    amenities?: string[];
    imageUrl?: string;
  }) => apiClient.post<RoomCategory>('/room-categories', payload).then((r) => r.data),
  update: (id: number, payload: Record<string, unknown>) =>
    apiClient.put<RoomCategory>(`/room-categories/${id}`, payload).then((r) => r.data),
  remove: (id: number) => apiClient.delete(`/room-categories/${id}`).then((r) => r.data),
};

export const roomApi = {
  byHotel: (hotelId: number) => apiClient.get<Room[]>(`/rooms/hotel/${hotelId}`).then((r) => r.data),
  available: (hotelId: number, categoryId?: number, guests?: number) =>
    apiClient
      .get<Room[]>('/rooms/available', { params: { hotelId, categoryId, guests } })
      .then((r) => r.data),
  create: (payload: {
    hotelId: number;
    categoryId: number;
    roomNumber: string;
    floor?: number;
    status?: RoomStatus;
  }) => apiClient.post<Room>('/rooms', payload).then((r) => r.data),
  updateStatus: (id: number, status: RoomStatus) =>
    apiClient.patch<Room>(`/rooms/${id}/status`, { status }).then((r) => r.data),
  remove: (id: number) => apiClient.delete(`/rooms/${id}`).then((r) => r.data),
};

export const bookingApi = {
  unavailableRoomIds: (hotelId: number, checkIn: string, checkOut: string) =>
    apiClient
      .get<number[]>('/bookings/unavailable-rooms', { params: { hotelId, checkIn, checkOut } })
      .then((r) => r.data),
  create: (payload: {
    hotelId: number;
    roomId: number;
    checkInDate: string;
    checkOutDate: string;
    guests: number;
    guestName?: string;
    guestEmail?: string;
    guestPhone?: string;
    specialRequests?: string;
  }) => apiClient.post<Booking>('/bookings', payload).then((r) => r.data),
  myBookings: () => apiClient.get<Booking[]>('/bookings/my').then((r) => r.data),
  all: () => apiClient.get<Booking[]>('/bookings').then((r) => r.data),
  byHotel: (hotelId: number) => apiClient.get<Booking[]>(`/bookings/hotel/${hotelId}`).then((r) => r.data),
  getById: (id: number) => apiClient.get<Booking>(`/bookings/${id}`).then((r) => r.data),
  checkIn: (id: number) => apiClient.post<Booking>(`/bookings/${id}/check-in`).then((r) => r.data),
  checkOut: (id: number) => apiClient.post<Booking>(`/bookings/${id}/check-out`).then((r) => r.data),
  cancel: (id: number) => apiClient.post<Booking>(`/bookings/${id}/cancel`).then((r) => r.data),
};

export const paymentApi = {
  pay: (payload: {
    bookingId: number;
    bookingReference: string;
    hotelName?: string;
    amount: number;
    paymentMethod: PaymentMethod;
  }) => apiClient.post<Payment>('/payments', payload).then((r) => r.data),
  myPayments: () => apiClient.get<Payment[]>('/payments/my').then((r) => r.data),
  all: () => apiClient.get<Payment[]>('/payments').then((r) => r.data),
  byBooking: (bookingId: number) => apiClient.get<Payment>(`/payments/booking/${bookingId}`).then((r) => r.data),
  refund: (id: number) => apiClient.post<Payment>(`/payments/${id}/refund`).then((r) => r.data),
};

export const reviewApi = {
  byHotel: (hotelId: number) => apiClient.get<Review[]>(`/reviews/hotel/${hotelId}`).then((r) => r.data),
  summary: (hotelId: number) =>
    apiClient.get<RatingSummary>(`/reviews/hotel/${hotelId}/summary`).then((r) => r.data),
  myReviews: () => apiClient.get<Review[]>('/reviews/my').then((r) => r.data),
  create: (payload: {
    hotelId: number;
    bookingId?: number;
    rating: number;
    title?: string;
    comment: string;
  }) => apiClient.post<Review>('/reviews', payload).then((r) => r.data),
  remove: (id: number) => apiClient.delete(`/reviews/${id}`).then((r) => r.data),
};

export const notificationApi = {
  my: () => apiClient.get<NotificationItem[]>('/notifications/my').then((r) => r.data),
  unreadCount: () =>
    apiClient.get<{ unreadCount: number }>('/notifications/my/unread-count').then((r) => r.data),
  markRead: (id: number) => apiClient.patch<NotificationItem>(`/notifications/${id}/read`).then((r) => r.data),
  markAllRead: () => apiClient.patch('/notifications/my/read-all').then((r) => r.data),
  all: () => apiClient.get<NotificationItem[]>('/notifications').then((r) => r.data),
};
