import styles from "./ToastContainer.module.css"
import { useToastStore } from "@/store/toastStore"
import { useEffect } from "react"

export default function ToastContainer() {
    const { toasts, remove } = useToastStore()

    useEffect(() => {
        const timers = toasts.map(toast =>
            setTimeout(() => remove(toast.id), 3000)
        )

        return () => timers.forEach(clearTimeout)
    }, [toasts, remove])

    return (
        <div className={styles.container}>
            {toasts.map(t => (
                <div
                    key={t.id}
                    className={`${styles.toast} ${styles[t.type]}`}
                >
                    {t.message}
                </div>
            ))}
        </div>
    )
}
