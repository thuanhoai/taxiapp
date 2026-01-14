import styles from "./TourPage.module.css"

const tours = [
    {
        id: 1,
        title: "Tour Đà Lạt 3N2Đ",
        location: "Đà Lạt, Việt Nam",
        price: "2.500.000đ",
        image:
            "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    },
    {
        id: 2,
        title: "Tour Phú Quốc nghỉ dưỡng",
        location: "Phú Quốc",
        price: "4.200.000đ",
        image:
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
    {
        id: 3,
        title: "Tour Sapa khám phá",
        location: "Sapa",
        price: "3.100.000đ",
        image:
            "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
    },
]

export default function TourPage() {
    return (
        <div className={styles.page}>
            {/* HERO */}
            <section className={styles.hero}>
                <div className="container">
                    <h1>Tour du lịch nổi bật</h1>
                    <p>Khám phá những hành trình tuyệt vời cùng TaxiGo</p>
                </div>
            </section>

            {/* LIST */}
            <section className="container">
                <div className={styles.grid}>
                    {tours.map(tour => (
                        <div key={tour.id} className={styles.card}>
                            <div className={styles.image}>
                                <img src={tour.image} alt={tour.title} />
                                <div className={styles.price}>{tour.price}</div>
                            </div>

                            <div className={styles.content}>
                                <h3>{tour.title}</h3>
                                <div className={styles.meta}>📍 {tour.location}</div>

                                <div className={styles.actions}>
                                    <button className={`${styles.btn} ${styles.outline}`}>
                                        Chi tiết
                                    </button>
                                    <button className={`${styles.btn} ${styles.primary}`}>
                                        Đặt ngay
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
