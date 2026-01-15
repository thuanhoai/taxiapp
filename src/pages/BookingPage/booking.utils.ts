export function calculatePrice(vehicle: string) {
    switch (vehicle) {
        case "suv":
            return 180000
        case "van":
            return 220000
        default:
            return 120000
    }
}
