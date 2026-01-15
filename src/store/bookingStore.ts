import { create } from "zustand"

export interface BookingData {
    pickup: string
    dropoff: string
    date: string
    time: string
    vehicle: string
    price: number
}

interface BookingState {
    booking: BookingData | null
    setBooking: (data: BookingData) => void
    clearBooking: () => void
}

export const useBookingStore = create<BookingState>(set => ({
    booking: null,
    setBooking: data => set({ booking: data }),
    clearBooking: () => set({ booking: null }),
}))
