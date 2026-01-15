import styles from "./LoginPage.module.css"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigate, useLocation } from "react-router-dom"
import { useAuthStore } from "@/store/authStore"
import { useState } from "react"

const loginSchema = z.object({
    email: z.string().email("Email không hợp lệ"),
    password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
})

type LoginForm = z.infer<typeof loginSchema>

export default function LoginPage() {
    const navigate = useNavigate()
    const location = useLocation()
    const login = useAuthStore(state => state.login)

    const [loading, setLoading] = useState(false)

    // ✅ NHẬN ĐÚNG KIỂU từ ProtectedRoute
    const from =
        (location.state as { from?: string })?.from || "/"

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginForm>({
        resolver: zodResolver(loginSchema),
    })

    const onSubmit = async (data: LoginForm) => {
        try {
            setLoading(true)

            // ⏳ giả lập call API
            await new Promise(res => setTimeout(res, 800))

            login({
                id: "1",
                name: "TaxiGo User",
                email: data.email,
            })

            // 🔁 quay về đúng trang trước đó
            navigate(from, { replace: true })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={styles.page}>
            <form
                className={styles.card}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
            >
                <div className={styles.logo}>
                    Taxi<span>Go</span>
                </div>

                <p className={styles.subtitle}>
                    Đăng nhập để quản lý chuyến đi của bạn
                </p>

                <div className={styles.field}>
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="email@example.com"
                        {...register("email")}
                        aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                        <p className={styles.error}>
                            {errors.email.message}
                        </p>
                    )}
                </div>

                <div className={styles.field}>
                    <label>Mật khẩu</label>
                    <input
                        type="password"
                        {...register("password")}
                        aria-invalid={!!errors.password}
                    />
                    {errors.password && (
                        <p className={styles.error}>
                            {errors.password.message}
                        </p>
                    )}
                </div>

                <button
                    className={styles.submit}
                    disabled={loading}
                >
                    {loading ? "Đang đăng nhập..." : "Đăng nhập"}
                </button>

                <div className={styles.footer}>
                    Chưa có tài khoản? <b>Đăng ký</b>
                </div>
            </form>
        </div>
    )
}
