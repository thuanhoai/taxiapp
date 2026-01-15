// src/routes/AppRoutes.tsx
import { Routes, Route } from "react-router-dom"
import MainLayout from "./MainLayout"

import HomePage from "@/pages/HomePage"
import BookingPage from "@/pages/BookingPage/BookingPage"
import TourPage from "../../pages/TourPage"
import AboutPage from "../../pages/AboutPage"
import ContactPage from "../../pages/ContactPage"
import LoginPage from "@/pages/LoginPage"

export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/booking" element={<BookingPage />} />
                <Route path="/tour" element={<TourPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
            </Route>

            <Route path="/login" element={<LoginPage />} />
        </Routes>
    )
}
