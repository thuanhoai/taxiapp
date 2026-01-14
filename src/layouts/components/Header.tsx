// src/layouts/components/Header.tsx
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export default function Header() {
    return (
        <header className="border-b bg-white">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link to="/" className="font-bold text-xl">🚕 TaxiGo</Link>

                <nav className="flex gap-6">
                    <Link to="/booking">Booking</Link>
                    <Link to="/tour">Tour</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </nav>

                <Button variant="outline">Login</Button>
            </div>
        </header>
    )
}
