import styles from "./BookingPage.module.css"

export default function BookingPage() {
    return (
        <div className={styles.page}>
            {/* HERO */}
            <section className={styles.hero}>
                <div className="container">
                    <h1>Đặt xe nhanh chóng & an toàn</h1>
                    <p>Chỉ cần vài bước để bắt đầu chuyến đi của bạn</p>
                </div>
            </section>

            {/* FORM */}
            <section className={styles.formWrapper}>
                <div className="container">
                    <div className={styles.formCard}>
                        <h2 className={styles.formTitle}>🚕 Thông tin chuyến đi</h2>

                        <div className={styles.field}>
                            <label>Điểm đón</label>
                            <input placeholder="Nhập điểm đón" />
                        </div>

                        <div className={styles.field}>
                            <label>Điểm đến</label>
                            <input placeholder="Nhập điểm đến" />
                        </div>

                        <div className={styles.field}>
                            <label>Loại xe</label>
                            <select>
                                <option>Xe thường</option>
                                <option>Xe VIP</option>
                                <option>Xe 7 chỗ</option>
                            </select>
                        </div>

                        <button className={styles.submitBtn}>
                            Tìm xe ngay
                        </button>
                    </div>
                </div>
            </section>

            {/* FEATURES */}
            <section className={styles.features}>
                <div className="container">
                    <div className={styles.featureGrid}>
                        {[
                            ["Nhanh chóng", "Xe gần bạn sẽ đến trong vài phút"],
                            ["An toàn", "Theo dõi hành trình theo thời gian thực"],
                            ["Giá tốt", "Không phụ phí, giá rõ ràng"],
                        ].map(([title, desc]) => (
                            <div key={title} className={styles.featureItem}>
                                <h3>{title}</h3>
                                <p>{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
