import { Routes, Route } from "react-router-dom"
import MainLayout from "@/layouts/components/MainLayout"
import ProtectedRoute from "./ProtectedRoute"

import HomePage from "@/pages/HomePage"
import BookingPage from "@/pages/BookingPage/BookingPage"
import TourPage from "@/pages/TourPage"
import AboutPage from "@/pages/AboutPage"
import ContactPage from "@/pages/ContactPage"
import LoginPage from "@/pages/LoginPage"
import BookingSuccessPage from "@/pages/BookingPage/BookingSuccessPage"


export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/tour" element={<TourPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />

                {/* 🔒 PROTECTED */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/booking" element={<BookingPage />} />
                    <Route path="/booking/success" element={<BookingSuccessPage />} />
                </Route>
            </Route>

            <Route path="/login" element={<LoginPage />} />
        </Routes>
    )
}
