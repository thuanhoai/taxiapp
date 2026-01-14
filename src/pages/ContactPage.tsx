import styles from "./ContactPage.module.css"

export default function ContactPage() {
    return (
        <div className={styles.page}>
            {/* HERO */}
            <section className={styles.hero}>
                <div className="container">
                    <h1>Liên hệ với TaxiGo</h1>
                    <p>
                        Chúng tôi luôn sẵn sàng hỗ trợ bạn 24/7 cho mọi chuyến đi
                    </p>
                </div>
            </section>

            {/* CONTENT */}
            <section className={styles.content}>
                <div className={`container ${styles.grid}`}>
                    {/* FORM */}
                    <div className={styles.formCard}>
                        <h2>📩 Gửi tin nhắn cho chúng tôi</h2>

                        <div className={styles.field}>
                            <label>Họ và tên</label>
                            <input placeholder="Nhập tên của bạn" />
                        </div>

                        <div className={styles.field}>
                            <label>Email</label>
                            <input placeholder="example@email.com" />
                        </div>

                        <div className={styles.field}>
                            <label>Nội dung</label>
                            <textarea placeholder="Nhập nội dung liên hệ..." />
                        </div>

                        <button className={styles.submitBtn}>
                            Gửi liên hệ
                        </button>
                    </div>

                    {/* INFO */}
                    <div className={styles.infoCard}>
                        <div className={styles.infoItem}>
                            <h4>📍 Địa chỉ</h4>
                            <p>123 Nguyễn Huệ, Quận 1, TP.HCM</p>
                        </div>

                        <div className={styles.infoItem}>
                            <h4>📞 Hotline</h4>
                            <p>1900 1234</p>
                        </div>

                        <div className={styles.infoItem}>
                            <h4>📧 Email</h4>
                            <p>support@taxigo.vn</p>
                        </div>

                        <div className={styles.infoItem}>
                            <h4>⏰ Thời gian làm việc</h4>
                            <p>24/7 – Tất cả các ngày</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* MAP */}
            <section className={styles.map}>
                <div className="container">
                    <iframe
                        src="https://maps.google.com/maps?q=ho%20chi%20minh&t=&z=13&ie=UTF8&iwloc=&output=embed"
                        loading="lazy"
                    />
                </div>
            </section>
        </div>
    )
}
