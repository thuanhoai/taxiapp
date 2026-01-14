import styles from "./AboutPage.module.css"

export default function AboutPage() {
    return (
        <div className={styles.page}>
            {/* HERO */}
            <section className={styles.hero}>
                <div className="container">
                    <h1>Chúng tôi là TaxiGo</h1>
                    <p>
                        Đối tác di chuyển & du lịch đáng tin cậy cho hàng ngàn khách hàng
                        mỗi năm.
                    </p>
                </div>
            </section>

            {/* INTRO */}
            <section className={styles.intro}>
                <div className={`container ${styles.introGrid}`}>
                    <div className={styles.introText}>
                        <h2>Đồng hành cùng mọi hành trình</h2>
                        <p>
                            TaxiGo ra đời với sứ mệnh mang đến giải pháp di chuyển an toàn,
                            nhanh chóng và minh bạch. Chúng tôi kết hợp công nghệ hiện đại
                            cùng đội ngũ tài xế chuyên nghiệp để phục vụ khách hàng tốt nhất.
                        </p>
                        <p>
                            Không chỉ là taxi, TaxiGo còn cung cấp các tour du lịch chất lượng
                            cao trên khắp Việt Nam.
                        </p>
                    </div>

                    <div className={styles.introImage}>
                        <img
                            src="https://images.unsplash.com/photo-1525609004556-c46c7d6cf023"
                            alt="Taxi service"
                        />
                    </div>
                </div>
            </section>

            {/* STATS */}
            <section className={styles.stats}>
                <div className={`container ${styles.statsGrid}`}>
                    <div className={styles.statItem}>
                        <h3>8+</h3>
                        <p>Năm kinh nghiệm</p>
                    </div>
                    <div className={styles.statItem}>
                        <h3>25k+</h3>
                        <p>Chuyến đi mỗi tháng</p>
                    </div>
                    <div className={styles.statItem}>
                        <h3>1.200+</h3>
                        <p>Tài xế đối tác</p>
                    </div>
                    <div className={styles.statItem}>
                        <h3>4.9★</h3>
                        <p>Đánh giá khách hàng</p>
                    </div>
                </div>
            </section>

            {/* VALUES */}
            <section className={styles.values}>
                <div className={`container ${styles.valuesGrid}`}>
                    <div className={styles.valueCard}>
                        <h4>🚕 An toàn</h4>
                        <p>Tài xế xác minh, theo dõi hành trình theo thời gian thực.</p>
                    </div>

                    <div className={styles.valueCard}>
                        <h4>⚡ Nhanh chóng</h4>
                        <p>Kết nối xe gần bạn chỉ trong vài giây.</p>
                    </div>

                    <div className={styles.valueCard}>
                        <h4>💰 Minh bạch</h4>
                        <p>Giá rõ ràng, không phụ phí ẩn.</p>
                    </div>
                </div>
            </section>
        </div>
    )
}
