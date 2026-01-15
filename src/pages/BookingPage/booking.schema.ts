import { z } from "zod"

export const bookingSchema = z.object({
    pickup: z.string().min(3, "Vui lòng nhập điểm đón"),
    dropoff: z.string().min(3, "Vui lòng nhập điểm đến"),
    date: z.string().min(1, "Chọn ngày đi"),
    time: z.string().min(1, "Chọn giờ"),
    vehicle: z.enum(["car", "suv", "van"]),
})

export type BookingForm = z.infer<typeof bookingSchema>
