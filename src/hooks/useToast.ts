import { useToastStore } from "@/store/toastStore"

export function useToast() {
    const show = useToastStore(state => state.show)

    return {
        success: (msg: string) => show(msg, "success"),
        error: (msg: string) => show(msg, "error"),
        info: (msg: string) => show(msg, "info"),
    }
}
