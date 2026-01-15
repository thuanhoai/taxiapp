import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigate } from "react-router-dom"

import styles from "./BookingPage.module.css"
import { bookingSchema } from "./booking.schema"
import type { BookingForm } from "./booking.schema"
import { calculatePrice } from "./booking.utils"
import { useBookingStore } from "@/store/bookingStore"

export default function BookingPage() {
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const setBooking = useBookingStore(state => state.setBooking)

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isValid },
    } = useForm<BookingForm>({
        resolver: zodResolver(bookingSchema),
        mode: "onChange",
    })

    const vehicle = watch("vehicle")

    const onSubmit = async (data: BookingForm) => {
        if (loading) return

        setLoading(true)

        try {
            // 🧪 fake API
            await new Promise(res => setTimeout(res, 800))

            const estimatedPrice = calculatePrice(data.vehicle)

            // ✅ lưu booking vào store
            setBooking({
                ...data,
                price: estimatedPrice,
            })

            // 👉 chuyển sang trang success
            navigate("/booking/success", { replace: true })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={styles.page}>
            <div className={styles.card}>
                <h1 className={styles.title}>Đặt xe</h1>
                <p className={styles.subtitle}>
                    Điền thông tin chuyến đi của bạn
                </p>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className={styles.form}
                    noValidate
                >
                    {/* PICKUP */}
                    <div className={styles.field}>
                        <label>Điểm đón</label>
                        <input
                            placeholder="VD: 123 Lê Lợi, Q1"
                            {...register("pickup")}
                        />
                        {errors.pickup && (
                            <p className={styles.error}>
                                {errors.pickup.message}
                            </p>
                        )}
                    </div>

                    {/* DROPOFF */}
                    <div className={styles.field}>
                        <label>Điểm đến</label>
                        <input
                            placeholder="VD: Sân bay Tân Sơn Nhất"
                            {...register("dropoff")}
                        />
                        {errors.dropoff && (
                            <p className={styles.error}>
                                {errors.dropoff.message}
                            </p>
                        )}
                    </div>

                    {/* DATE & TIME */}
                    <div className={styles.row}>
                        <div className={styles.field}>
                            <label>Ngày</label>
                            <input type="date" {...register("date")} />
                            {errors.date && (
                                <p className={styles.error}>
                                    {errors.date.message}
                                </p>
                            )}
                        </div>

                        <div className={styles.field}>
                            <label>Giờ</label>
                            <input type="time" {...register("time")} />
                            {errors.time && (
                                <p className={styles.error}>
                                    {errors.time.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* VEHICLE */}
                    <div className={styles.field}>
                        <label>Loại xe</label>
                        <select {...register("vehicle")}>
                            <option value="">Chọn loại xe</option>
                            <option value="car">Xe thường</option>
                            <option value="suv">SUV</option>
                            <option value="van">Xe 7 chỗ</option>
                        </select>
                        {errors.vehicle && (
                            <p className={styles.error}>
                                {errors.vehicle.message}
                            </p>
                        )}
                    </div>

                    {/* PRICE */}
                    {vehicle && (
                        <div className={styles.price}>
                            Giá ước tính:
                            <strong>
                                {" "}
                                {calculatePrice(vehicle).toLocaleString()} đ
                            </strong>
                        </div>
                    )}

                    {/* SUBMIT */}
                    <button
                        className="btn-primary"
                        disabled={!isValid || loading}
                    >
                        {loading ? "Đang xử lý..." : "Xác nhận đặt xe"}
                    </button>
                </form>
            </div>
        </div>
    )
}
