import { Navigate, Outlet, useLocation } from "react-router-dom"
import { useAuthStore } from "@/store/authStore"

export default function ProtectedRoute() {
    const user = useAuthStore(state => state.user)
    const location = useLocation()

    // ❌ Chưa đăng nhập → chuyển sang login
    if (!user) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location.pathname }}
            />
        )
    }

    // ✅ Đã đăng nhập → cho phép đi tiếp
    return <Outlet />
}
