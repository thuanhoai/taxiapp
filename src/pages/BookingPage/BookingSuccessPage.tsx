import { useNavigate } from "react-router-dom"
import styles from "./BookingSuccessPage.module.css"

export default function BookingSuccessPage() {
    const navigate = useNavigate()

    return (
        <div className={styles.page}>
            <div className={styles.card}>
                <div className={styles.icon}>✅</div>

                <h1>Đặt xe thành công!</h1>
                <p>
                    Chuyến đi của bạn đã được ghi nhận.
                    Tài xế sẽ liên hệ với bạn sớm nhất.
                </p>

                <div className={styles.actions}>
                    <button
                        className="btn-primary"
                        onClick={() => navigate("/")}
                    >
                        Về trang chủ
                    </button>

                    <button
                        className="btn-outline"
                        onClick={() => navigate("/booking")}
                    >
                        Đặt chuyến mới
                    </button>
                </div>
            </div>
        </div>
    )
}
