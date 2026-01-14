// src/pages/LoginPage.tsx
import { Button } from "@/components/ui/button"

export default function LoginPage() {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="w-full max-w-sm space-y-4 border p-6 rounded-xl">
                <h1 className="text-xl font-bold text-center">Đăng nhập</h1>

                <input className="w-full border p-3 rounded" placeholder="Email" />
                <input
                    className="w-full border p-3 rounded"
                    type="password"
                    placeholder="Password"
                />

                <Button className="w-full">Login</Button>
            </div>
        </div>
    )
}
