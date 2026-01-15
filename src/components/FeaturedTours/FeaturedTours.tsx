import styles from "./FeaturedTours.module.css"

const tours = [
    {
        id: 1,
        title: "Đà Lạt mộng mơ",
        desc: "Không khí se lạnh – săn mây – chill nhẹ",
        price: "2.500.000đ",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    },
    {
        id: 2,
        title: "Phú Quốc nghỉ dưỡng",
        desc: "Biển xanh – resort – thư giãn tuyệt đối",
        price: "4.200.000đ",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
    {
        id: 3,
        title: "Sapa khám phá",
        desc: "Núi non – bản làng – trải nghiệm văn hóa",
        price: "3.100.000đ",
        image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
    },
]

export default function FeaturedTours() {
    return (
        <section className={styles.section}>
            <div className="container">
                {/* HEADER */}
                <div className={styles.header}>
                    <h2>🌄 Tour nổi bật</h2>
                    <p>
                        Những hành trình được yêu thích nhất dành cho bạn
                    </p>
                </div>

                {/* GRID */}
                <div className={styles.grid}>
                    {tours.map(tour => (
                        <div key={tour.id} className={styles.card}>
                            <div className={styles.image}>
                                <img src={tour.image} alt={tour.title} />
                                <span className={styles.price}>
                                    {tour.price}
                                </span>
                            </div>

                            <div className={styles.body}>
                                <h3>{tour.title}</h3>
                                <p>{tour.desc}</p>

                                <button className={styles.btn}>
                                    Xem chi tiết →
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
