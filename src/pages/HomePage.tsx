import styles from "./HomePage.module.css"
import FeaturedTours from "@/components/FeaturedTours/FeaturedTours"
import BookingPage from "./BookingPage/BookingPage"
import AboutSection from "@/components/home/AboutSection"

export default function HomePage() {
    return (
        <>
            {/* HERO */}
            <section className={styles.hero}>
                <div className={styles.overlay} />

                <div className={styles.heroContent}>
                    <div className="container">
                        <span className={styles.badge}>🚕 Taxi Driver For Hire</span>

                        <h1 className={styles.title}>
                            Trusted & Cheapest <br />
                            Taxi For You
                        </h1>

                        <p className={styles.subtitle}>
                            TaxiGo cung cấp dịch vụ taxi & tour du lịch an toàn,
                            nhanh chóng với chi phí tối ưu cho mọi hành trình.
                        </p>

                        <div className={styles.actions}>
                            <button className="btn-primary">Đặt xe ngay</button>
                            <button className="btn-outline">Xem tour</button>
                        </div>

                        {/* TRUST */}
                        <div className={styles.trust}>
                            <span>⭐ 4.9/5 đánh giá</span>
                            <span>🚗 25.000+ chuyến / tháng</span>
                            <span>🛡 100% tài xế xác minh</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURES */}
            <section className={styles.features}>
                <div className="container">
                    <div className={styles.featureGrid}>
                        {[
                            {
                                icon: "⚡",
                                title: "Nhanh chóng",
                                desc: "Tìm xe gần bạn chỉ trong vài giây",
                            },
                            {
                                icon: "🛡",
                                title: "An toàn",
                                desc: "Theo dõi hành trình & tài xế xác minh",
                            },
                            {
                                icon: "💰",
                                title: "Giá tốt",
                                desc: "Giá minh bạch, không phụ phí",
                            },
                        ].map((item) => (
                            <div key={item.title} className={styles.featureCard}>
                                <div className={styles.icon}>{item.icon}</div>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <BookingPage />

            {/* FEATURED TOURS */}
            <FeaturedTours />

            <AboutSection />

            {/* CTA */}
            <section className={styles.cta}>
                <div className="container">
                    <h2>Sẵn sàng cho chuyến đi tiếp theo?</h2>
                    <p>Đặt xe hoặc tour chỉ với vài thao tác đơn giản</p>
                    <button className="btn-primary">Bắt đầu ngay</button>
                </div>
            </section>
        </>
    )
}
