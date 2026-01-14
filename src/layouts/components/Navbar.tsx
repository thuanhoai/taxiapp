import { Link } from "react-router-dom"
import styles from "./Navbar.module.css"

export default function Navbar() {
    return (
        <>
            {/* TOP BAR */}
            <div className={styles.topbar}>
                <div className={`container ${styles.topbarContent}`}>
                    <div>📞 (88) 0011-52256 | ✉ info@taxigo.com</div>
                    <div>📍 25 Street, City Road</div>
                </div>
            </div>

            {/* MAIN NAV */}
            <header className={styles.navbar}>
                <div className={`container ${styles.navbarContent}`}>
                    <Link to="/" className={styles.logo}>
                        🚕 TaxiGo
                    </Link>

                    <nav className={styles.menu}>
                        <Link to="/">Home</Link>
                        <Link to="/booking">Booking</Link>
                        <Link to="/tour">Tour</Link>
                        <Link to="/about">About</Link>
                        <Link to="/contact">Contact</Link>
                    </nav>

                    <div className={styles.mobileToggle}>☰</div>
                </div>
            </header>
        </>
    )
}
