import { Routes, Route } from 'react-router-dom'
import TaxiPage from '../features/taxi/TaxiPage'

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<TaxiPage />} />
        </Routes>
    )
}
