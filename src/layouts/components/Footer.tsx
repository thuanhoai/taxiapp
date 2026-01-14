import styles from "./Footer.module.css"

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.column}>
                        <h4>🚕 TaxiGo</h4>
                        <p>Dịch vụ taxi & tour du lịch an toàn, nhanh chóng.</p>
                    </div>

                    <div className={styles.column}>
                        <h4>Dịch vụ</h4>
                        <ul>
                            <li>Đặt xe</li>
                            <li>Tour du lịch</li>
                            <li>Thuê xe</li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h4>Công ty</h4>
                        <ul>
                            <li>Giới thiệu</li>
                            <li>Liên hệ</li>
                            <li>Điều khoản</li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h4>Liên hệ</h4>
                        <p>Email: support@taxigo.vn</p>
                        <p>Hotline: 1900 1234</p>
                    </div>
                </div>

                <div className={styles.bottom}>
                    © 2026 TaxiGo. All rights reserved.
                </div>
            </div>
        </footer>
    )
}
