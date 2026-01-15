import styles from "./AboutSection.module.css"

export default function AboutSection() {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.grid}`}>
                {/* TEXT */}
                <div className={styles.content}>
                    <span className={styles.badge}>Về TaxiGo</span>
                    <h2>
                        Nền tảng đặt xe & tour <br />
                        tiện lợi – an toàn – minh bạch
                    </h2>
                    <p>
                        TaxiGo giúp bạn di chuyển và du lịch dễ dàng hơn
                        với đội ngũ tài xế chuyên nghiệp, giá cả rõ ràng
                        và công nghệ hiện đại.
                    </p>

                    <ul className={styles.list}>
                        <li>🚕 Tài xế được xác minh</li>
                        <li>⚡ Đặt xe trong vài giây</li>
                        <li>💰 Không phụ phí ẩn</li>
                    </ul>
                </div>

                {/* IMAGE */}
                <div className={styles.imageWrap}>
                    <img
                        src="https://images.unsplash.com/photo-1525609004556-c46c7d6cf023"
                        alt="TaxiGo service"
                    />
                </div>
            </div>
        </section>
    )
}
