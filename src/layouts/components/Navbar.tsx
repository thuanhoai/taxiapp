import { useState } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import styles from "./Navbar.module.css"
import { useAuthStore } from "@/store/authStore"

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()

    const user = useAuthStore(state => state.user)
    const logout = useAuthStore(state => state.logout)

    const closeMenu = () => setOpen(false)

    const goTo = (path: string) => {
        closeMenu()
        navigate(path)
    }

    const goBooking = () => {
        if (!user) {
            goTo("/login")
        } else {
            goTo("/booking")
        }
    }

    const handleLogout = () => {
        logout()
        goTo("/")
    }

    return (
        <header className={styles.header}>
            <div className={`container ${styles.nav}`}>
                {/* LOGO */}
                <div
                    className={styles.logo}
                    onClick={() => goTo("/")}
                    role="button"
                >
                    Taxi<span>Go</span>
                </div>

                {/* DESKTOP MENU */}
                <nav className={styles.menu}>
                    <NavLink to="/" end>Home</NavLink>

                    <button
                        className={styles.linkBtn}
                        onClick={goBooking}
                    >
                        Booking
                    </button>

                    <NavLink to="/tour">Tour</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/contact">Contact</NavLink>
                </nav>

                {/* DESKTOP ACTIONS */}
                <div className={styles.actions}>
                    {user ? (
                        <div className={styles.user}>
                            <span className={styles.userName}>
                                👤 {user.name}
                            </span>
                            <button
                                className="btn-outline"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <>
                            <button
                                className="btn-outline"
                                onClick={() => goTo("/login")}
                            >
                                Đăng nhập
                            </button>
                            <button
                                className="btn-primary"
                                onClick={goBooking}
                            >
                                Đặt xe
                            </button>
                        </>
                    )}
                </div>

                {/* HAMBURGER */}
                <button
                    className={styles.hamburger}
                    onClick={() => setOpen(prev => !prev)}
                    aria-label="Toggle menu"
                >
                    ☰
                </button>
            </div>

            {/* MOBILE MENU */}
            {open && (
                <div className={styles.mobileMenu}>
                    <nav>
                        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>

                        <button
                            className={styles.mobileLink}
                            onClick={goBooking}
                        >
                            Booking
                        </button>

                        <NavLink to="/tour" onClick={closeMenu}>Tour</NavLink>
                        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
                        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
                    </nav>

                    {user ? (
                        <button
                            className={`${styles.mobileBtn} btn-outline`}
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    ) : (
                        <>
                            <button
                                className={`${styles.mobileBtn} btn-outline`}
                                onClick={() => goTo("/login")}
                            >
                                Đăng nhập
                            </button>
                            <button
                                className={`${styles.mobileBtn} btn-primary`}
                                onClick={goBooking}
                            >
                                Đặt xe ngay
                            </button>
                        </>
                    )}
                </div>
            )}
        </header>
    )
}
